import React, { Component } from 'react';
import ComponentsSidebar from '../shared/ComponentsSidebar';
import { Form, Col, Row, Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

export function EmployeeCertification() {
    const { employee_uuid } = useParams();

    return (
        <div>
            <div className="container d-flex p-md-0">
                <ComponentsSidebar employee_uuid={employee_uuid}/>
                <div className="az-content-body pd-lg-l-40 d-flex flex-column vh-box">
                    <div className="az-content-breadcrumb">
                        <span>Home</span>
                        <span>Employee</span>
                        <span>Certification</span>
                    </div>
                    <h2 className="az-content-title">Employee Certification</h2>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Institution</label>
                                <Form.Control type='text' />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Issued Date</label>
                                <Form.Control type='date' />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Expiration Date</label>
                                <Form.Control type='text' />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Description</label>
                                <Form.Control type='text' />
                            </Col>
                        </Row>
                    </Form.Group>
                                      

                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Attachment</label>
                                <Form.Control type='file' />
                            </Col>
                        </Row>
                    </Form.Group>

                    

                    <Form.Group className='mt-2'>
                        <Row>
                            <Col className='col-md-8'>
                                <div className="col-sm-6 col-md-3 mg-t-10 mg-md-t-0">
                                    <Button variant="outline-primary btn-rounded btn-block">Submit</Button>
                                </div>
                            </Col>
                        </Row>
                    </Form.Group>
                </div>{/* az-content-body */}
            </div>{/* container */}
        </div>
    )
}

export default EmployeeCertification;
