import React from 'react'
import { useGetClientById } from '../../actions/client-actions'
import ComponentsClientSidebar from '../shared/ComponentsClientSidebar'
import { Card, Col, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min'
import { useState } from 'react'
import { useEffect } from 'react'

function ClientDetails() {
    const params = useParams()
    console.log(params.id)
    const [clientDetail,setClientDetail]= useState()
    const { data:clientDetailsById, isLoading } = useGetClientById(params.id)

    useEffect(() => {
        if (clientDetailsById) {
          setClientDetail(clientDetailsById);
        }
      }, [clientDetailsById]);
    return (
        <div>
            {isLoading ? "Loading...." : <div className='container d-flex p-md-0'>
                <ComponentsClientSidebar />
                <div className="az-content-body pd-lg-l-40 d-flex flex-column">
                    <div className="az-content-breadcrumb">
                        <span>Setting</span>
                        <span>Client</span>
                        <span>Details</span>
                    </div>
                    <Card>
                        <Card.Body>
                            <Row>
                                <Col>
                                    <Card style={{ width: '18rem' }}>
                                        <Card.Body>
                                            <Card.Title>{clientDetail?.client_name}</Card.Title>
                                            <Card.Subtitle className="mb-2 text-muted">{clientDetail?.contact_mail}</Card.Subtitle>
                                            <p>{clientDetail?.contact_phone_number}</p>
                                            <p>{clientDetail?.contact_address}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </div>
            </div>}

        </div>
    )
}

export default ClientDetails