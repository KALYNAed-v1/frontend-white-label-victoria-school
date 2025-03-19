require('dotenv').config();
const axios = require('axios');

const GITLAB_URL = process.env.GITLAB_URL || 'https://gitlab.com';
const ACCESS_TOKEN = process.env.GITLAB_ACCESS_TOKEN;
const SOURCE_NAMESPACE = process.env.GITLAB_NAMESPACE; // Родительская группа/пользователь
const SOURCE_PROJECT = process.env.GITLAB_PROJECT; // Родительский репозиторий
const API_URL = `${GITLAB_URL}/api/v4`;
const HEADERS = { 'Private-Token': ACCESS_TOKEN, 'Content-Type': 'application/json' };

/**
 * Получает список форков
 */
async function getForks() {
    try {
        const url = `${API_URL}/projects/${encodeURIComponent(`${SOURCE_NAMESPACE}/${SOURCE_PROJECT}`)}/forks`;
        const response = await axios.get(url, { headers: HEADERS });

        if (response.status !== 200) {
            console.error(`Ошибка получения списка форков: ${response.statusText}`);
            return [];
        }

        return response.data;
    } catch (error) {
        console.error('Ошибка при запросе форков:', error.response ? error.response.data : error.message);
        return [];
    }
}

/**
 * Создаёт Merge Request в родительском репозитории (source_branch = master, target_project_id = ID форка)
 */
async function createMergeRequest(fork) {
    try {
        const forkId = fork.id; // ID форка
        const forkNamespace = fork.namespace.full_path; // Группа/пользователь форка
        const forkProject = fork.path; // Имя форка

        console.log(`🔄 Создаём MR в ${SOURCE_NAMESPACE}/${SOURCE_PROJECT}, цель — ${forkNamespace}/${forkProject}...`);

        const url = `${API_URL}/projects/${encodeURIComponent(`${SOURCE_NAMESPACE}/${SOURCE_PROJECT}`)}/merge_requests`;
        const data = {
            source_branch: `master`, // master из родительского репозитория
            target_branch: `master`, // master в форке
            title: `Sync ${SOURCE_NAMESPACE}/${SOURCE_PROJECT} -> ${forkNamespace}/${forkProject}`,
            remove_source_branch: false,
            allow_collaboration: true,
            target_project_id: forkId // Указываем, что цель MR — форк
        };

        const response = await axios.post(url, data, { headers: HEADERS });

        if (response.status === 201) {
            const mrIid = response.data.iid;
            console.log(`✅ MR создан в ${SOURCE_NAMESPACE}/${SOURCE_PROJECT}, цель — ${forkNamespace}/${forkProject} (ID: ${mrIid})`);

            // Автоматическое принятие MR
            await acceptMergeRequest(SOURCE_NAMESPACE, SOURCE_PROJECT, mrIid, forkNamespace, forkProject);
        } else {
            console.error(`⚠️ Ошибка создания MR в ${SOURCE_NAMESPACE}/${SOURCE_PROJECT}: ${JSON.stringify(response.data, null, 2)}`);
        }
    } catch (error) {
        console.error(`⚠️ Ошибка создания MR: ${error.response ? JSON.stringify(error.response.data, null, 2) : error.message}`);
    }
}

/**
 * Принимает созданный Merge Request
 */
async function acceptMergeRequest(namespace, project, mrIid, forkNamespace, forkProject) {
    try {
        await new Promise(r => setTimeout(r, 5000));
        const url = `${API_URL}/projects/${encodeURIComponent(`${forkNamespace}/${forkProject}`)}/merge_requests/${mrIid}/merge`;
        const response = await axios.put(url, {}, { headers: HEADERS });

        if (response.status === 200) {
            console.log(`✅ MR принят в ${namespace}/${project}, цель — ${forkNamespace}/${forkProject}!`);
        } else {
            console.error(`⚠️ Ошибка при принятии MR: ${JSON.stringify(response.data, null, 2)}`);
        }
    } catch (error) {
        console.error(`⚠️ Ошибка при принятии MR: ${error.response ? JSON.stringify(error.response.data, null, 2) : error.message}`);
    }
}

/**
 * Основной процесс
 */
async function main() {
    console.log('🚀 Запуск синхронизации форков...');
    
    const forks = await getForks();
    if (forks.length === 0) {
        console.log('❌ Нет форков для обновления.');
        return;
    }

    for (const fork of forks) {
        await createMergeRequest(fork);
    }
}

main().catch((error) => console.error('❌ Ошибка выполнения скрипта:', error));
