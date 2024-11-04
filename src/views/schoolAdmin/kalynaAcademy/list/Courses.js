// ** React Imports
import { Fragment } from 'react'

// ** Product components
import CoursesCards from './CoursesCards'
import CoursesHeader from './CoursesHeader'
import CoursesSearchbar from './CoursesSearchbar'

// ** Third Party Components
//import classnames from 'classnames'

// ** Reactstrap Imports
//import { Pagination, PaginationItem, PaginationLink } from 'reactstrap'

const CoursesPage = props => {
  // ** Props
  const {
    store,
    dispatch,
    getData,
    deleteCourse,
    changePosition
  } = props

  return (
    <Fragment>

        <CoursesHeader
          store={store}
          dispatch={dispatch}
          openCreateModal={props.openCreateModal}
        />
  
        <CoursesSearchbar dispatch={dispatch} getData={getData} store={store} />
        {store.data.length ? (
          
            <CoursesCards
              store={store}
              dispatch={dispatch}
              //addToCart={addToCart}
              //activeView={activeView}
              items={store.data}
              getData={getData}
              deleteCourse={deleteCourse}
              changePosition={changePosition}
              //getCartItems={getCartItems}
              //addToWishlist={addToWishlist}
              //deleteCartItem={deleteCartItem}
              //deleteWishlistItem={deleteWishlistItem}
            />
            
          
        ) : (
          <div className='d-flex justify-content-center mt-2'>
            <p>Нічого не знайдено</p>
          </div>
        )}
      </Fragment>

  )
}

export default CoursesPage
