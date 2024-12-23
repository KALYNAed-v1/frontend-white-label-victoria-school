// ** Navigation imports
//import apps from './apps'
// import pages from './pages'
// import forms from './forms'
// import tables from './tables'
// import others from './others'
// import charts from './charts'

// import uiElements from './ui-elements'

// ** Merge & Export
//export default [...dashboards, ...apps, ...pages, ...uiElements, ...forms, ...tables, ...charts, ...others]

import classes from './classes'
import notifications from './notifications'
import plans from './plans'
import documents from './documents'
import schedule from './schedule'
import marathons from './marathons'
import vocabulary from './vocabulary'

export default [...schedule, ...classes, ...vocabulary, ...marathons, ...documents, ...plans]
