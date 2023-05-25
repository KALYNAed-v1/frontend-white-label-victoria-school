// ** React Imports
import { Outlet } from 'react-router-dom'

// ** Core Layout Import
// !Do not remove the Layout import
import Layout from '@layouts/VerticalLayout'

// ** Menu Items Array
// import verticalNavigation from '@src/navigation/vertical'
import studentNavigation from '@src/navigation/student'
import teacherNavigation from '@src/navigation/teacher'
import schoolAdminNavigation from '@src/navigation/schoolAdmin'
import adminNavigation from '@src/navigation/admin'
import { useSelector } from 'react-redux'

const VerticalLayout = props => {
  // const [menuData, setMenuData] = useState([])
  let navigation = []

  const user = useSelector(state => state.auth.user)

  if (user) {
    if (user.role === 'student') {
      navigation = studentNavigation
    } else if (user.role === 'teacher') {
      navigation = teacherNavigation
    } else if (user.role === 'schoolAdmin') {
      navigation = schoolAdminNavigation
    } else if (user.role === 'admin') {
      navigation = adminNavigation
    } else {
      navigation = []
    }
  }

  // ** For ServerSide navigation
  // useEffect(() => {
  //   axios.get(URL).then(response => setMenuData(response.data))
  // }, [])

  return (
    <Layout menuData={navigation} {...props}>
      <Outlet />
    </Layout>
  )
}

export default VerticalLayout
