// ** React Imports
import { Fragment } from 'react'

// ** Product components
import CoursesCards from './CoursesCards'

const OwnCourses = props => {
  // ** Props
  const {
    store,
    dispatch,
    getData,
  } = props

  return (
    <Fragment>
        {store.data.length ? (
            <CoursesCards
              store={store}
              dispatch={dispatch}
              items={store.data}
              getData={getData}
            />
        ) : (
          <div className='d-flex justify-content-center mt-2'>
            <p>Нічого не знайдено</p>
          </div>
        )}
      </Fragment>

  )
}

export default OwnCourses
