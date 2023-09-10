import admins from './admins'
import courses from './courses'
import settings from './settings'
import schedule from './schedule'
import analytics from './analytics'
import lessons from './lessons'

export default [...analytics, ...schedule, ...lessons, ...admins, ...courses, ...settings]