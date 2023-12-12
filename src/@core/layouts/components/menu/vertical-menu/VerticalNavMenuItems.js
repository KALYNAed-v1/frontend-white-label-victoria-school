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

const VerticalMenuNavItems = props => {
  // ** Components Object
  const Components = {
    VerticalNavMenuLink,
    VerticalNavMenuGroup,
    VerticalNavMenuSectionHeader
  }

  const user = useSelector(state => state.auth.user)
  const isSubscriptionExpired = useSelector((state) => state.auth.isSubscriptionExpired)

  // ** Render Nav Menu Items
  const RenderNavItems = props.items.map((item, index) => {
    if (item.subscriptionExpiredDisable && isSubscriptionExpired) {
      item.disabled = true
    }

    const TagName = Components[resolveNavItemComponent(item)]

    let userCanView = user && (!item.permission || (user.permissions && user.permissions.find(p => p.permission.key === item.permission)))

    if (item.children) {
      return canViewMenuGroup(item) && <TagName item={item} index={index} key={item.id} {...props} />
    }

    return canViewMenuItem(item) && userCanView && <TagName key={item.id || item.header} item={item} {...props} />
  })

  return RenderNavItems
}

export default VerticalMenuNavItems
