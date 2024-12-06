import { Fragment, useEffect, useState } from "react"
import { Card, CardBody, CardHeader, CardLink, CardText, CardTitle, Input } from "reactstrap"

const RoomLinkBlock = ({ store }) => {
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
                disabled={false}
                defaultValue={roomLink}
                onChange={(e) => {
                  setRoomLink(e.target.value)
                }}
              />
            </CardText>
            <CardLink onClick={() => { window.open(roomLink, '_blank').focus() }}>
              Відкрити
            </CardLink>
            
          </CardBody>
        </Card>
      
    </Fragment>
  )
}

export default RoomLinkBlock
