import React, { useEffect, useState } from 'react'
import ComponentsClientSidebar from '../shared/ComponentsClientSidebar'
import { Button, Col, Form, Row } from 'react-bootstrap'
import { useClientUpdateById, useCreateClient, useGetClientById } from '../../actions/client-actions'
import { useRef } from 'react';
import { useHistory, useLocation } from 'react-router-dom/cjs/react-router-dom.min';

function AddClient() {
    const FormRef = useRef(null);
    const history = useHistory()
    const location = useLocation()
    let id= location?.state?.rowId
    console.log(location)
    const { mutate: postNewClient } = useCreateClient()
    const {mutate:patchClientInfo,}=useClientUpdateById()
    const [clientData, setClientData] = useState(
        {
            contact_address: "",
            client_name: "",
            contact_mail: "",
            contact_manager: "",
            client_short_name: "",
            contact_phone_number: "",
        }
    )

    const handleChange = (e) => {
        setClientData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = () => {
        let FormValidity = FormRef.current.reportValidity();
        if(FormValidity===true && location?.state?.rowId){
            console.log(clientData)
            try {
                patchClientInfo({id,clientData},{
                    onSuccess:(response)=>{
                        console.log(response)
                        history.push('/client/onboard')
                    }
                })
            } catch (error) {
                
            }
           
        }else if(FormValidity===true){
            console.log("create")
            try {
                postNewClient(clientData,{
                    onSuccess:(response)=>{
                        history.push('/client/onboard')
                    }
                })
            } catch (error) {
                console.error(error);
            }
        }
    }
  
        const { data:clientDetailsById, isLoading } = useGetClientById(location?.state?.rowId)
        

    useEffect(()=>{
        if(location?.state?.rowId){
            setClientData(clientDetailsById)
        }
    },[clientDetailsById])



    return (
        <div>
            <div className='container d-flex p-md-0'>
                <ComponentsClientSidebar />
                <div className="az-content-body pd-lg-l-40 d-flex flex-column">
                    <div className="az-content-breadcrumb">
                        <span>Setting</span>
                        <span>Client</span>
                        <span>{id?"Edit":"Add"}</span>

                    </div>
                    <h3 className="az-content-title">{id?"Edit Client":"New Client"}</h3>
                    <form ref={FormRef}>
                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Name</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="client_name"
                                        value={clientData?.client_name}
                                        onChange={(e) => handleChange(e)}
                                        required />
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Short Name</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="client_short_name"
                                        value={clientData?.client_short_name}
                                        onChange={(e) => handleChange(e)}
                                        required />
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Phone Number</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="contact_phone_number"
                                        value={clientData?.contact_phone_number}
                                        onChange={(e) => handleChange(e)}
                                        required />
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Email</label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Type Text"
                                        name="contact_mail"
                                        value={clientData?.contact_mail}
                                        onChange={(e) => handleChange(e)}
                                        required />
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Manager</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="contact_manager"
                                        value={clientData?.contact_manager}
                                        onChange={(e) => handleChange(e)}
                                        required />
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Address</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="contact_address"
                                        value={clientData?.contact_address}
                                        onChange={(e) => handleChange(e)}
                                        required />
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group className='mt-2'>
                            <Row>
                                <Col className='col-md-8'>
                                    <div className="col-sm-6 col-md-3 mg-t-10 mg-md-t-0">
                                        <Button
                                            variant="outline-primary btn-rounded btn-block"
                                            onClick={handleSubmit}
                                        >
                                            Submit
                                        </Button>
                                    </div>
                                </Col>
                            </Row>
                        </Form.Group>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddClient