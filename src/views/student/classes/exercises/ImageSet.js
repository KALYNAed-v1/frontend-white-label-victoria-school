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
import { Row, Col, Badge } from 'reactstrap'
import parse from 'html-react-parser'


import '@styles/react/libs/swiper/swiper.scss'
import { Fragment } from 'react'

SwiperCore.use([Navigation, Grid, Pagination, EffectFade, EffectCube, EffectCoverflow, Autoplay, Lazy, Virtual])

const params = {
  pagination: {
    clickable: true
  }
}

const ImageSet = ({ exercise, exerciseIndex, sectionPosition, commentsButton }) => {
  return (
    <Fragment>
      { commentsButton ? commentsButton : null }
      {exercise.name && exercise.name !== '' && exercise.name !== '<p></p>' && exercise.name !== '<p></p>\n' && exercise.name.replace(/<\/?p[^>]*>/g, "").trim() !== '' && (
        <span className='d-block text-start'>
          <h4><Badge color='primary'>{sectionPosition}.{exerciseIndex}</Badge> {parse(exercise.name.replace(/<\/?p[^>]*>/g, ""))}</h4>
        </span>
      )}

      <Row>
        <Col sm='12'>
          <Swiper dir={'ltr'} {...params}>
            {exercise.data.image_set.map(item => (
              <SwiperSlide>
                <img src={item.url} alt={v4()} className='img-fluid' />
              </SwiperSlide>
            ))}
          </Swiper>
        </Col>
      </Row>

      <div className='divider'>
        <div className='divider-text'>
        
        </div>
      </div>
    </Fragment>
  )
}

export default ImageSet
