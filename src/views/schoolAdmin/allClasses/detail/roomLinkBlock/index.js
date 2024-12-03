import { Fragment, useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { Card, CardBody, CardHeader, CardLink, CardText, CardTitle, Input } from "reactstrap"
import { updateRoomLink } from "../store"

const RoomLinkBlock = ({ store }) => {
  const dispatch = useDispatch()

  const [roomLink, setRoomLink] = useState('')


  useEffect(() => {
    setRoomLink(store.class.roomLink)
  }, [store])

  return (
    <Fragment>
      
        <Card className='invoice-action-wrapper'>
          <CardHeader>
            <CardTitle tag='h4'>Посилання на зустріч</CardTitle>
          </CardHeader>
          <CardBody>
            <CardText>
              <Input
                name='roomLink'
                type='text'
                defaultValue={roomLink}
                onChange={(e) => {
                  setRoomLink(e.target.value)
                }}
              />
            </CardText>
            {/* <CardLink onClick={() => { dispatch(updateRoomLink(roomLink)) }}>
              Змінити
            </CardLink> */}
            <CardLink onClick={() => { window.open(roomLink, '_blank').focus() }}>
              Відкрити
            </CardLink>
            
          </CardBody>
        </Card>
      
    </Fragment>
  )
}

export default RoomLinkBlock
