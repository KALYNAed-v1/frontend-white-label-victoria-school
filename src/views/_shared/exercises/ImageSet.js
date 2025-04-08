import SwiperCore, {
  Grid,
  Lazy,
  Virtual,
  Autoplay,
  Navigation,
  Pagination,
  EffectFade,
  EffectCube,
  EffectCoverflow
} from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import { v4 } from 'uuid'
import { Row, Col } from 'reactstrap'


import '@styles/react/libs/swiper/swiper.scss'
import { Fragment } from 'react'

SwiperCore.use([Navigation, Grid, Pagination, EffectFade, EffectCube, EffectCoverflow, Autoplay, Lazy, Virtual])

const params = {
  pagination: {
    clickable: true
  }
}

/*
  exercise={exercise}
  exerciseNativeIndex={exerciseNativeIndex}
  exerciseSettings={exerciseSettings}
  exerciseUserAnswers={store.userAnswers[exercise.id]}
  exerciseLessonSectionIndex={exerciseLessonSectionIndex}
  userRole={user.role}
  readOnly={false}
  setAnswer={setAnswer}
  addToVocabulary={addToVocabulary}
*/
const ImageSet = ({ exercise }) => {
  return (
    <Fragment>
      <Row>
        <Col sm='12'>
            <Swiper dir={'ltr'} {...params}>
              {
                exercise.data.image_set.map(item => (
                  <SwiperSlide>
                    <img loading="lazy" src={item.url} alt={v4()} className='img-fluid' />
                  </SwiperSlide>
                ))
              }
          </Swiper>
        </Col>
      </Row>
    </Fragment>
  )
}

export { ImageSet }
