const axios = require('axios');

const GITLAB_URL = process.env.GITLAB_URL || 'https://gitlab.com';
const ACCESS_TOKEN = process.env.GITLAB_ACCESS_TOKEN;
const SOURCE_NAMESPACE = process.env.GITLAB_NAMESPACE;
const SOURCE_PROJECT = process.env.GITLAB_PROJECT;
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
 * Создаёт Merge Request из upstream/master в master форка
 */
async function createMergeRequest(fork) {
    try {
        const forkId = fork.id;
        const forkPath = fork.path_with_namespace;

        console.log(`🔄 Создаём MR в ${forkPath} из ${SOURCE_NAMESPACE}/${SOURCE_PROJECT}...`);

        const url = `${API_URL}/projects/${forkId}/merge_requests`;
        const data = {
            source_branch: `master`, // Ветка master из родительского репозитория
            target_branch: `master`, // Ветка master форка
            title: 'Sync with upstream master',
            remove_source_branch: false,
            allow_collaboration: true,
            target_project_id: forkId, // ID форка
            source_project_id: `${SOURCE_NAMESPACE}%2F${SOURCE_PROJECT}` // ID родительского проекта
        };

        const response = await axios.post(url, data, { headers: HEADERS });

        if (response.status === 201) {
            const mrId = response.data.id;
            console.log(`✅ MR создан в ${forkPath} (ID: ${mrId})`);

            // Автоматическое принятие MR
            await acceptMergeRequest(forkId, mrId, forkPath);
        } else {
            console.error(`⚠️ Ошибка создания MR в ${forkPath}: ${JSON.stringify(response.data, null, 2)}`);
        }
    } catch (error) {
        console.error(`⚠️ Ошибка создания MR в форке: ${error.response ? JSON.stringify(error.response.data, null, 2) : error.message}`);
    }
}

/**
 * Принимает созданный Merge Request
 */
async function acceptMergeRequest(forkId, mrId, forkPath) {
    try {
        const url = `${API_URL}/projects/${forkId}/merge_requests/${mrId}/merge`;
        const response = await axios.put(url, {}, { headers: HEADERS });

        if (response.status === 200) {
            console.log(`✅ MR принят в ${forkPath}!`);
        } else {
            console.error(`⚠️ Ошибка при принятии MR в ${forkPath}: ${JSON.stringify(response.data, null, 2)}`);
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
