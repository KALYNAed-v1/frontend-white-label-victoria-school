import admins from './admins'
import courses from './courses'
import settings from './settings'
import calendar from './calendar'
import analytics from './analytics'
import lessons from './lessons'

export default [...analytics, ...calendar, ...lessons, ...admins, ...courses, ...settings]