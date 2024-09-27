// ** React Imports
import { Fragment, useEffect, useState } from 'react'

// ** Reactstrap Imports
import { Row, Col, Card, Input, Label, Button, CardBody, CardTitle, CardHeader, Spinner } from 'reactstrap'

import { useDispatch } from 'react-redux'
import { updateSystemSettings } from './store'
import { Plus, X } from 'react-feather'

const CustomLinksTabContent = ({ store }) => {
  const dispatch = useDispatch()

  const [customLinks, setCustomLinks] = useState([])



  useEffect(() => {
    if (store.settings) {
      const customLinksSetting = store.settings.find(s => s.key === 'customLinks')

      if (customLinksSetting) {
        setCustomLinks(customLinksSetting.data)
      }
    }
  }, [store.settings])

  const save = () => {
    dispatch(updateSystemSettings([
      {
        key: 'customLinks',
        data: customLinks
      }
    ]))
  }

  const addCustomLink = () => {
    const maxIndex = customLinks.reduce((value, current) => {
      return parseInt(current.index) > parseInt(value) ? parseInt(current.index) : parseInt(value);
    }, 0)

    setCustomLinks(
      customLinks.concat([
        {
          index: parseInt(maxIndex + 1),
          url: '',
          name: ''
        }
      ])
    )
  }

  const removeCustomLink = (index) => {
    setCustomLinks(customLinks.filter((wp) => {
      return parseInt(wp.index) !== parseInt(index)
    }))
  }

  const changeCustomLink = (index, url) => {
    setCustomLinks(customLinks.map((wp) => {
      if (parseInt(wp.index) === parseInt(index)) {
        wp.url = url
      }

      return wp;
    }))
  }

  const changeCustomLinkName = (index, name) => {
    setCustomLinks(customLinks.map((wp) => {
      if (parseInt(wp.index) === parseInt(index)) {
        wp.name = name
      }

      return wp;
    }))
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='border-bottom'>
          <CardTitle tag='h4'>Custom links</CardTitle>
        </CardHeader>
        <CardBody className='py-2 my-25'>
          <Row>
            <Col xs={12}>
              {
                customLinks.map((wp, wpIndex, wpArray) => {
                  return (
                    <Row className='justify-content-between align-items-center'>
                      <Col md={wpArray.length > 1 ? 5 : 6}>
                        <Input
                          type='text'
                          id={`custom-link-name-${wp.index}`}
                          placeholder='Назва'
                          onChange={(e) => {
                            changeCustomLinkName(wp.index, e.target.value)
                          }}
                          value={wp.name}
                        />
                      </Col>
                      <Col md={6}>
                        <Input
                          type='text'
                          id={`custom-link-url-${wp.index}`}
                          placeholder='Посилання'
                          onChange={(e) => {
                            changeCustomLink(wp.index, e.target.value)
                          }}
                          value={wp.url}
                        />
                      </Col>
                      {
                        wpArray.length > 1 && (
                          <Col md={1}>
                            <Button color='danger' className='text-nowrap' onClick={() => removeCustomLink(wp.index)} outline>
                              <X size={14} />
                            </Button>
                          </Col>
                        )
                      }

                      <Col sm={12}>
                        <hr />
                      </Col>
                    </Row>
                  )
                })
              }

              <Row>
                <Col sm={12}>
                  <Button className='btn-icon' color='primary' onClick={() => addCustomLink()}>
                    <Plus size={14} />
                    <span className='align-middle ms-25'>Додати елемент</span>
                  </Button>
                </Col>
              </Row>
            </Col>
          </Row>

          <Row>
            <Col className='mt-2' sm='12'>
              {
                store.isUpdating ? (
                  <Button.Ripple outline color='primary' disabled>
                    <Spinner color='red' size='sm' />
                  </Button.Ripple>
                ) : (
                  <Button onClick={save} className='me-1' color='primary' >
                    Зберегти зміни
                  </Button>
                )
              }
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Fragment>
  )
}

export default CustomLinksTabContent
