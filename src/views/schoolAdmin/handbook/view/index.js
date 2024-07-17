import { Fragment, useEffect } from "react" 
import parse from 'html-react-parser'
import ReactPlayer from 'react-player'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { EditorState, ContentState, convertToRaw } from 'draft-js'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Row, Col, Card, CardHeader, CardTitle, CardBody, Button } from 'reactstrap'
import reactStringReplace from 'react-string-replace';

import '@styles/react/libs/editor/editor.scss'
import '@styles/base/plugins/forms/form-quill-editor.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/base/pages/page-blog.scss'
import { getHandbook } from "./store";

const SchoolAdminViewHandbook = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const store = useSelector((state) => state.schoolAdminHandbookView)

  const { id } = useParams()

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getHandbook(parseInt(id)))
  }, [dispatch])

  if (store.isLoading) {
    return (
      <div className='invoice-add-wrapper'>
        <Row className='invoice-add'>
          <Col xl={8} md={8} sm={12}>
            <Fragment>
              <Card className='invoice-preview-card'>
                <CardBody className='invoice-padding'>
                  <Spinner />
                </CardBody>
              </Card>
            </Fragment>
          </Col>
        </Row>
      </div>
    )
  }

  return (
    <Fragment>
      <Row>
        <Col xs={12}>
          <Card>
            <CardHeader className='border-bottom'>
              <CardTitle tag='h4'>{store.data ? store.data.title : ''}</CardTitle>
            </CardHeader>
            <CardBody className='py-2 my-25'>
              
                <Row>
                  <Col md='12' className='mb-2' sm='12'>
                    {store.data && store.data.image && (
                      <img width="100%" src={ store.data.image.originalUrl } />
                    )}
                  </Col>

                  {
                    store.data && store.data.videoUrl && store.data.videoUrl.trim() !== '' && (
                      <Col md='12' className='mb-2' sm='12'>
                        {store.data.videoUrl.includes('https://drive.google.com/') ? (
                          <iframe src={store.data.videoUrl} width={'100%'} height="480"></iframe>
                        ) : (
                          <ReactPlayer url={store.data.videoUrl} width={'100%'} />
                        )}
                      </Col>
                    )
                  }
                  
                  {
                    store.data && (
                      
                      <p style={{ lineHeight: '40px' }}>
                        { parse(
                          store.data.description.replaceAll('<p></p>', '<p><br/></p>').replaceAll('<h5></h5>', '<h5><br/></h5>'), 
                          { 
                            replace: (node) => {
                              const regex = /\[video\](.*?)\[\/video\]/ism;

                              if (node.type === 'text' && node.data.includes('[video]')) {
                                const elem = reactStringReplace(node.data, regex, (match, i) => {
                                  console.log(match)

                                  return (
                                    match.includes('https://drive.google.com/') ? (
                                      <iframe src={match} width={'100%'} height="480"></iframe>
                                    ) : (
                                      <ReactPlayer url={match} width={'100%'} />
                                    )
                                  );
                                })

                                return <span>{elem.map(el => (<span>{el}</span>))}</span>
                              }

                              return node
                            }
                          }
                          )
                        }
                      </p>
                      
                    )
                  }
                  
                  <Col className='mt-50'>
                    <Button color='secondary' outline onClick={() => navigate('/handbook')}>
                      Повернутись
                    </Button>
                  </Col>
                </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Fragment>
  )
}

export default SchoolAdminViewHandbook