import { Fragment, createRef, useState } from "react" 
import { selectThemeColors } from '@utils'
import Select from 'react-select'
import draftToHtml from 'draftjs-to-html';
import { Editor } from 'react-draft-wysiwyg'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { EditorState, ContentState, convertToRaw } from 'draft-js'
import { Row, Col, Card, CardHeader, CardTitle, CardBody, Label, Button, Form, Input} from 'reactstrap'

import '@styles/react/libs/editor/editor.scss'
import '@styles/base/plugins/forms/form-quill-editor.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/base/pages/page-blog.scss'
import { createHandbook } from "../list/store"

const handbookTypes = [
  { value: 'school', label: 'Для школи' },
]


const AdminCreateHandbook = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const store = useSelector((state) => state.adminHandbookList)


  const [title, setTitle] = useState('')
  const [type, setType] = useState('school')
  const [description, setDescription] = useState('')
  const [imageContent, setImageContent] = useState(null)
  const [imageMime, setImageMime] = useState(null)
  const [videoUrl, setVideoUrl] = useState(null)
  const imageFileInputRef = createRef()

  const onChangeImageFileInput = (e) => {
    const reader = new FileReader(),
      files = e.target.files;

    setImageMime(files[0].type)

    reader.onload = function () {
      setImageContent(reader.result)
    }

    reader.readAsDataURL(files[0])
  }

  const onSubmit = () => {
    dispatch(createHandbook({
      title,
      type,
      description: draftToHtml(convertToRaw(description.getCurrentContent())),
      image: {
        content: imageContent,
        mime: imageMime
      },
      imageMime,
      videoUrl
    }))
  }

  return (
    <Fragment>
      <Row>
        <Col xs={12}>
          <Card>
            <CardHeader className='border-bottom'>
              <CardTitle tag='h4'>Створення статті</CardTitle>
            </CardHeader>
            <CardBody className='py-2 my-25'>
              <Form className='mt-2' onSubmit={e => e.preventDefault()}>
                <Row>
                  <Col md='6' className='mb-2'>
                    <Label className='form-label' for='handbook-title'>
                      Назва
                    </Label>
                    <Input id='handbook-title' onChange={(e) => setTitle(e.target.value)} />
                  </Col>
                  <Col md='6' className='mb-2'>
                    <Label className='form-label' for='handbook-category'>
                      Для кого?
                    </Label>
                    <Select
                      id='blog-edit-category'
                      isClearable={false}
                      theme={selectThemeColors}
                      value={handbookTypes[0]}
                      isMulti={false}
                      name='colors'
                      options={handbookTypes}
                      className='react-select'
                      classNamePrefix='select'
                    />
                  </Col>
                  <Col sm='12' className='mb-2'>
                    <Label className='form-label'>Контент</Label>
                    <Editor
                      editorState={description}
                      onEditorStateChange={data => setDescription(data)}
                      toolbar={{
                        options: ['inline', 'blockType', 'fontSize', 'list', 'textAlign', 'colorPicker', 'emoji', 'remove', 'history', 'image'],
                        inline: {
                          options: ['bold', 'italic', 'underline', 'strikethrough'],
                        },
                        image: {
                          previewImage: true,
                          uploadCallback: (file) => {
                            return new Promise((resolve, reject) => {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                resolve({
                                  data: {
                                    url: reader.result,
                                  },
                                });
                              };
            
                              reader.onerror = (reason) => reject(reason);
            
                              reader.readAsDataURL(file);
                            });
                          },
                          alt: { present: true, mandatory: true },
                        },
                      }}
                    />
                  </Col>
                  <Col md='6' className='mb-2' sm='12'>
                    <Label className='form-label' for='imageFile'>
                      Картинка:
                    </Label>
                    <Input id='imageFile' type="file" accept='image/*' ref={imageFileInputRef} onChange={onChangeImageFileInput} />
                  </Col>
                  <Col md='6' className='mb-2' sm='12'>
                    <Label className='form-label' for='handbook-title'>
                      Посилання на відео
                    </Label>
                    <Input id='handbook-video-link' onChange={(e) => setVideoUrl(e.target.value)} />
                  </Col>
                  <Col className='mt-50'>
                    <Button color='primary' className='me-1' onClick={onSubmit} disabled={store.isCreating}>
                      Створити
                    </Button>
                    <Button color='secondary' outline onClick={() => navigate('/handbook')}>
                      Повернутись
                    </Button>
                  </Col>
                </Row>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Fragment>
  )
}

export default AdminCreateHandbook