import DataTable from 'react-data-table-component'
import { ChevronDown, Play, X } from 'react-feather'

import Spinner from '@src/@core/components/spinner/Loading-spinner'
import { useDispatch, useSelector } from 'react-redux'
import { Badge, Button, Col, Input, Row } from 'reactstrap'
import ReactPaginate from 'react-paginate'
import AsyncSelect from 'react-select/async'
import Avatar from '@components/avatar'
import { components } from 'react-select' // eslint-disable-line
import { selectThemeColors } from '@utils'

import useApi from '@src/api'

import '@styles/react/libs/react-select/_react-select.scss'

import { changeParams, deleteVocabulary, getVocabulary, toggleCreateModal } from './store'
import { useState } from 'react'
import { useEffect } from 'react'

const Table = ({ data, params, total, isLoading }) => {
  const dispatch = useDispatch()
  const auth = useSelector(state => state.auth)

  const [audio, setAudio] = useState(null)

  useEffect(() => {
    if (audio) {
      audio.play()
      setAudio(null)
    }
  }, audio)

  let playAudio = (url) => {
    setAudio(new Audio(url))
  }

  const progressComponent = () => {
    return (
      <div className='mb-5'>
        <Spinner />
      </div>
    )
  }

  let initAudio = (phrase) => {
    const utterThis = new SpeechSynthesisUtterance(phrase);
    utterThis.voice = window.speechSynthesis.getVoices()[0];
    //utterThis.rate = 1
    window.speechSynthesis.speak(utterThis);
    
    // inputTxt.blur();


    // const source = 'https://translate.google.com/translate_tts?tl=En-gb' +
    //     '&q=' +
    //     encodeURIComponent(phrase) +
    //     '&client=tw-ob';
    // const audio = new Audio(source);
    // audio.play();
  };

  const columns = [
    {
      name: '',
      sortable: false,
      minWidth: '300px',
      sortField: null,
      selector: row => row.id,
      cell: row => {
        

        return (
          <div className='d-flex justify-content-left align-items-center'>
          
            <div className='d-flex flex-column'>
              <Button color='secondary'
                onClick={() => {
                  if (row.audioUrl) {
                    playAudio(row.audioUrl)
                  } else {
                    initAudio(row.phrase)
                  }
                }}
              >
                <Play size={14} />
              </Button>
            </div>
          </div>
        )
      }
    },
    {
      name: 'Фраза',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            { row.phrase ? row.phrase : '-' }
          </div>
        </div>
      )
    },
    {
      name: 'Переклад',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            { row.translation ? row.translation : '-' }
          </div>
        </div>
      )
    },
    {
      name: 'Мій варіант',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            { row.customTranslation ? row.customTranslation : '-' }
          </div>
        </div>
      )
    },
    {
      name: '',
      sortable: false,
      sortField: null,
      selector: row => row.id,
      cell: row => (
        <div className='d-flex justify-content-left align-items-center'>
          <div className='d-flex flex-column'>
            <Button color='danger' onClick={() => dispatch(deleteVocabulary(row.id))}>
              <X size={14} />
            </Button>
          </div>
        </div>
      )
    },
  ]

  const loadUsers = (q) => {
    return useApi
      .teacherVocabularyUsers({ q })
      .then(res => {
        return res.data.data.map((item) => {
          item.value = item.id
          item.label = `${ item.firstName } ${ item.lastName }${parseInt(data.id) === parseInt(auth.user.id) ? ' (мій)' : ''}`
          
          return item;
        })
      })
      .catch(err => {
        console.log(err)
      })
  }

  const UserComponent = ({ data, ...props }) => {
    return (
      <components.Option {...props}>
        <div className='d-flex flex-wrap align-items-center'>
          { data.avatar ? 
            (<Avatar className='my-0 me-1' size='sm' img={data.avatar.originalUrl} />) :
            (<Avatar className='my-0 me-1' size='sm' initials content={`${data.firstName} ${data.lastName}`} />)
          }
          <div>{`${data.firstName} ${data.lastName}${parseInt(data.id) === parseInt(auth.user.id) ? ' (мій)' : ''}`}</div>
        </div>
      </components.Option>
    )
  }

  const pagination = () => {
    const count = Number(Math.ceil(total / params.itemsPerPage))

    
    return (
      <ReactPaginate
        previousLabel={''}
        nextLabel={''}
        pageCount={count || 1}
        activeClassName='active'
        forcePage={params.currentPage !== 0 ? params.currentPage - 1 : 0}
        onPageChange={page => {
          dispatch(changeParams({
            currentPage: page.selected + 1
          }))
          dispatch(getVocabulary())
        }}
        pageClassName={'page-item'}
        nextLinkClassName={'page-link'}
        nextClassName={'page-item next'}
        previousClassName={'page-item prev'}
        previousLinkClassName={'page-link'}
        pageLinkClassName={'page-link'}
        containerClassName={'pagination react-paginate justify-content-end my-2 pe-1'}
      />
    )
  }

  const header = () => {
    return (
      <div className='invoice-list-table-header w-100 me-1 ms-50 mt-2 mb-75'>
        <Row>
          <Col xl='2' className='d-flex align-items-center p-0'>
            <div className='d-flex align-items-center w-100'>
              <label htmlFor='rows-per-page'>Показати</label>
              <Input
                className='mx-50'
                type='select'
                id='rows-per-page'
                value={params.itemsPerPage}
                onChange={(v) => {
                  dispatch(changeParams({
                    itemsPerPage: v.value
                  }))
                  dispatch(getVocabulary())
                }}
                style={{ width: '5rem' }}
              >
                <option value='10'>10</option>
                <option value='25'>25</option>
                <option value='50'>50</option>
              </Input>
            </div>
          </Col>
          <Col xl='6' className='d-flex align-items-center p-0 pe-xl-1 p-0 mt-xl-0 mt-1'>
            <div className='d-flex align-items-center'>
              <label htmlFor='vocabulary-students'>Студент: </label>
              <div style={{ marginLeft: '5px', width: '300px'}}>
                <AsyncSelect
                  defaultOptions
                  isClearable={false}
                  menuPlacement="auto"
                  menuPosition="fixed"
                  styles={{
                    menu: (base) => ({
                      ...base,
                      width: "max-content",
                      minWidth: "100%"
                    })
                  }}
                  id='vocabulary-students'
                  name='db-react-select'
                  className='react-select mr-1'
                  classNamePrefix='select'
                  onChange={(v) => {
                    dispatch(changeParams({
                      userId: v.id
                    }))
                    dispatch(getVocabulary())
                  }}
                  theme={selectThemeColors}
                  loadOptions={(q) => loadUsers(q)}
                  components={{
                    Option: UserComponent
                  }}
                />
              </div>
            </div>
          </Col>
          <Col
            xl='4'
            className='d-flex align-items-sm-center justify-content-xl-end justify-content-start flex-xl-nowrap flex-wrap flex-sm-row flex-column pe-xl-1 p-0 mt-xl-0 mt-1'
          >
            <div className='d-flex align-items-center mb-sm-0 mb-1 me-1'>
              <label className='mb-0' htmlFor='search-invoice'>
                Пошук:
              </label>
              <Input
                id='search-invoice'
                className='ms-50 w-100'
                type='text'
                value={params.q}
                onChange={e => {
                  dispatch(changeParams({
                    q: e.target.value
                  }))
                  dispatch(getVocabulary())
                }}
              />
            </div>
            <div className='d-flex align-items-center table-header-actions'>
              <Button className='add-new-user' color='primary' onClick={() => dispatch(toggleCreateModal(true))}>
                Додати
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    )
  }

  console.log(data)

  return (
    <div className='react-dataTable'>
      <DataTable
        noHeader
        subHeader
        sortServer
        pagination
        responsive
        paginationServer
        columns={columns}
        sortIcon={<ChevronDown />}
        className='react-dataTable'
        paginationComponent={pagination}
        data={data}
        progressPending={isLoading}
        progressComponent={progressComponent()}
        subHeaderComponent={
          header()
        }
      />
    </div>
  )
}

export default Table
