import admins from './admins'
import courses from './courses'
import settings from './settings'
import schedule from './schedule'
import analytics from './analytics'
import lessons from './lessons'
import handbook from './handbook'
import teacher from './teacher'
import marathons from './marathons'

export default [...analytics, ...schedule, ...lessons, ...marathons, ...courses, ...admins, ...handbook, ...settings, ...teacher]