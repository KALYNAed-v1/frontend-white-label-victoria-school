import admins from './admins'
import courses from './courses'
import settings from './settings'
import schedule from './schedule'
import analytics from './analytics'
import lessons from './lessons'
import handbook from './handbook'
import teacher from './teacher'
import marathons from './marathons'
import kalynaAcademy from './kalynaAcademy'
import allClasses from './allClasses'

export default [...analytics, ...schedule, ...lessons, ...marathons, ...allClasses, ...courses, ...kalynaAcademy, ...admins, ...handbook, ...settings, ...teacher]