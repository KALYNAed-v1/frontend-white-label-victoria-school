import { useSelector } from 'react-redux'

// ** Vertical Menu Components
import VerticalNavMenuLink from './VerticalNavMenuLink'
import VerticalNavMenuGroup from './VerticalNavMenuGroup'
import VerticalNavMenuSectionHeader from './VerticalNavMenuSectionHeader'

// ** Utils
import {
  canViewMenuItem,
  canViewMenuGroup,
  resolveVerticalNavMenuItemComponent as resolveNavItemComponent
} from '@layouts/utils'
import { Circle } from 'react-feather'

const VerticalMenuNavItems = props => {
  // ** Components Object
  const Components = {
    VerticalNavMenuLink,
    VerticalNavMenuGroup,
    VerticalNavMenuSectionHeader
  }

  const { user, school } = useSelector(state => state.auth)
  const system = useSelector(state => state.system)
  const isSubscriptionExpired = useSelector((state) => state.auth.isSubscriptionExpired)
  const customLinks = system.data.find(d => d.key === 'customLinks')
  let items = props.items

  if (customLinks && customLinks.data.filter(cl => cl.name !== '' && cl.url !== '').length > 0 && ['schoolAdmin', 'teacher'].includes(user.role)) {
    if (!props.parentItem) {
      if (school.platformPlan && school.platformPlan.platformPlan && !school.platformPlan.platformPlan.showPartners) {
        items = items
      } else {
        items = [
          ...items,
          ...[{
            header: 'Наші партнери'
          }],
          ...customLinks.data.filter(cl => cl.name !== '' && cl.url !== '').map((cl) => ({
            id: `custom-link-${cl.index}`,
            title: cl.name,
            icon: <Circle size={12} />,
            navLink: cl.url,
            newTab: true,
            subscriptionExpiredDisable: false,
          }))
        ]
      }
    }
  }

  // ** Render Nav Menu Items
  let RenderNavItems = items.map((item, index) => {
    if (item.subscriptionExpiredDisable && isSubscriptionExpired) {
      item.disabled = true
    }

    const TagName = Components[resolveNavItemComponent(item)]

    let userCanView = user && (!item.permission || (user.permissions && user.permissions.find(p => p.permission.key === item.permission)))

    if (item.id === 'plans' && user.role === 'student') {
      userCanView = user.role === 'student' && school.plansType === 1 && userCanView
    }

    if (item.children) {
      return canViewMenuGroup(item) && <TagName item={item} index={index} key={item.id} {...props} />
    }

    return canViewMenuItem(item) && userCanView && <TagName key={item.id || item.header} item={item} {...props} />
  })

  return RenderNavItems
}

export default VerticalMenuNavItems
