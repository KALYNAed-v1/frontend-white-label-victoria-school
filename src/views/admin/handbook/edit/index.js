import { Fragment, createRef, useEffect, useState } from "react" 
import { selectThemeColors } from '@utils'
import Select from 'react-select'
import draftToHtml from 'draftjs-to-html';
import { Editor } from 'react-draft-wysiwyg'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { EditorState, ContentState, convertToRaw } from 'draft-js'
import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { Row, Col, Card, CardHeader, CardTitle, CardBody, Label, Button, Form, Input} from 'reactstrap'

import '@styles/react/libs/editor/editor.scss'
import '@styles/base/plugins/forms/form-quill-editor.scss'
import '@styles/react/libs/react-select/_react-select.scss'
import '@styles/base/pages/page-blog.scss'
import { createHandbook } from "../list/store"
import { deleteHandbook, editHandbook, getHandbook } from "./store";
import htmlToDraft from "html-to-draftjs";

const handbookTypes = [
  { value: 'school', label: 'Для школи' },
]

const AdminEditHandbook = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const store = useSelector((state) => state.adminHandbookEdit)

  const { id } = useParams()
  const [title, setTitle] = useState(store.data ? store.data.title : '')
  const [type, setType] = useState('school')
  const [description, setDescription] = useState(EditorState.createEmpty())
  const [imageContent, setImageContent] = useState(null)
  const [imageMime, setImageMime] = useState(null)
  const [videoUrl, setVideoUrl] = useState(store.data ? store.data.videoUrl : null)
  const imageFileInputRef = createRef()

  // ** Get suer on mount
  useEffect(() => {
    dispatch(getHandbook(parseInt(id)))
  }, [dispatch])

  useEffect(() => {
    if (store.data) {
      setTitle(store.data ? store.data.title : null)
      setVideoUrl(store.data ? store.data.videoUrl : null)
      
      if (store.data.description) {
        const descriptionBlocksFromHtml = htmlToDraft(store.data.description);
        const { contentBlocks, entityMap } = descriptionBlocksFromHtml;
        const contentState = ContentState.createFromBlockArray(contentBlocks, entityMap);
        const editorState = EditorState.createWithContent(contentState);
        setDescription(editorState)
      }
    }
  }, [store.data])


  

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
    dispatch(editHandbook({
      id: store.data.id,
      title,
      type,
      description: draftToHtml(convertToRaw(description.getCurrentContent())),
      image: {
        content: imageContent,
        mime: imageMime
      },
      videoUrl
    }))
  }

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
              <CardTitle tag='h4'>Редагування статті</CardTitle>
            </CardHeader>
            <CardBody className='py-2 my-25'>
              <Form className='mt-2' onSubmit={e => e.preventDefault()}>
                <Row>
                  <Col md='6' className='mb-2'>
                    <Label className='form-label' for='handbook-title'>
                      Назва
                    </Label>
                    <Input id='handbook-title' defaultValue={title} value={title} onChange={(e) => setTitle(e.target.value)} />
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
                        options: ['inline', 'blockType', 'fontSize', 'list', 'textAlign', 'colorPicker', 'emoji', 'remove', 'history'],
                        inline: {
                          options: ['bold', 'italic', 'underline', 'strikethrough'],
                        }
                      }}
                    />
                  </Col>
                  <Col md='6' className='mb-2' sm='12'>
                    {store.data && store.data.image && (
                      <img width="100%" src={ store.data.image.originalUrl } />
                    )}
                  </Col>
                  <Col md='6' className='mb-2' sm='12'>
                    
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
                    <Input id='handbook-video-link' defaultValue={videoUrl} value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} />
                  </Col>
                  <Col className='mt-50'>
                    <Button color='primary' className='me-1' onClick={onSubmit} disabled={store.isEditing}>
                      Зберегти
                    </Button>
                    <Button color='danger' className='me-1' onClick={() => dispatch(deleteHandbook(store.data.id))} disabled={store.isEditing}>
                      Видалити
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

export default AdminEditHandbook