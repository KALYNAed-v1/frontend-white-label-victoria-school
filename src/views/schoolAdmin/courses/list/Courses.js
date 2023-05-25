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
    deleteCourse
  } = props

  // ** Handles pagination
  // const handlePageChange = val => {
  //   if (val === 'next') {
  //     dispatch(getData({ ...store.params, page: store.params.page + 1 }))
  //   } else if (val === 'prev') {
  //     dispatch(getData({ ...store.params, page: store.params.page - 1 }))
  //   } else {
  //     dispatch(getData({ ...store.params, page: val }))
  //   }
  // }

  // ** Render pages
  // const renderPageItems = () => {
  //   const arrLength =
  //     store.total !== 0 && store.data.length !== 0 ? Number(store.total) / store.data.length : 3

  //   return new Array(Math.trunc(arrLength)).fill().map((item, index) => {
  //     return (
  //       <PaginationItem
  //         key={index}
  //         active={store.params.page === index + 1}
  //         onClick={() => handlePageChange(index + 1)}
  //       >
  //         <PaginationLink href='/' onClick={e => e.preventDefault()}>
  //           {index + 1}
  //         </PaginationLink>
  //       </PaginationItem>
  //     )
  //   })
  // }

  // // ** handle next page click
  // const handleNext = () => {
  //   if (store.params.page !== Number(store.total) / store.data.length) {
  //     handlePageChange('next')
  //   }
  // }

  console.log(store)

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
