import React, { useState, useRef } from 'react';
import ComponentsSidebar from '../../shared/ComponentsSidebar';
import { Form, Col, Row, Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import {
    useEmployeeEducationUpdateFn, useGetEmployeeEducationByUUID
  } from "../../../actions/employee-actions";

export function EmployeeEducation() {
    const { employee_uuid } = useParams();

    const FormRef = useRef(null);

    const [employeeEducationData, setEmployeeEducationData] = useState({});

    const {
        data: getEmployeeEducationFn,
        isLoading: loadingGetEmployeeEducationFn,
      } = useGetEmployeeEducationByUUID(employee_uuid);

    const {
        mutate: patchEmployeeEducationFn,
        isLoading: loadingEmployeeEducationFn,
      } = useEmployeeEducationUpdateFn();

    const updateEmployeeEducationHandeler = () => {
        let FormValidity = FormRef.current.reportValidity();
        console.log("eeee", employeeEducationData)

        if (FormValidity === true) {
            let userData = {
                attachment: employeeEducationData.attachment,
                start_date: employeeEducationData.start_date,
                grade: employeeEducationData.grade,
                major: employeeEducationData.major,
                institution: employeeEducationData.institution,
                degree: employeeEducationData.degree,
                description: employeeEducationData.description,
                end_date: employeeEducationData.end_date,
              }
            
            console.log("ssd", employeeEducationData);
            console.log("userdta", userData);
            patchEmployeeEducationFn(
              { employee_uuid, userData },
              {
                onSuccess: (response) => {
                  console.log(response);
                  //refetchEmergencyContactByUUID();
                },
              }
            );
          }
    }

    const handleInputChange = (event) => {
        const { name, value } = event.target;
      
        if (event.target.type === "file") {
          setEmployeeEducationData({
            ...employeeEducationData,
            [name]: event.target.files[0], // Capture the selected file object
          });
        } else {
          setEmployeeEducationData({
            ...employeeEducationData,
            [name]: value,
          });
        }
    };

    console.log('ggg', getEmployeeEducationFn)

    return (
        <div>
            <div className="container d-flex p-md-0">
            <ComponentsSidebar employee_uuid={employee_uuid}/>
                <div className="az-content-body pd-lg-l-40 d-flex flex-column vh-box">
                    <div className="az-content-breadcrumb">
                        <span>Home</span>
                        <span>Employee</span>
                        <span>Education</span>
                    </div>
                    <h2 className="az-content-title">Employee Education</h2>
                    <form ref={FormRef}>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Degree</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="degree"
                                onChange={handleInputChange}
                                value={employeeEducationData.degree}
                                required />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Institution</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="institution"
                                onChange={handleInputChange}
                                value={employeeEducationData.institution}
                                required />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Major</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="major"
                                onChange={handleInputChange}
                                value={employeeEducationData.major}
                                required />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Start Date</label>
                                <Form.Control 
                                type="date"
                                placeholder="Type Text"
                                name="start_date"
                                onChange={handleInputChange}
                                value={employeeEducationData.start_date}
                                required />
                            </Col>
                        </Row>
                    </Form.Group>
                                       <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>End Date</label>
                                <Form.Control 
                                type="date"
                                placeholder="Type Text"
                                name="end_date"
                                onChange={handleInputChange}
                                value={employeeEducationData.end_date}
                                required />
                            </Col>
                        </Row>
                    </Form.Group>

                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Grade</label>
                                <Form.Control
                                type="text"
                                placeholder="Type Text"
                                name="grade"
                                onChange={handleInputChange}
                                value={employeeEducationData.grade}
                                required />
                            </Col>
                        </Row>
                    </Form.Group>

                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Description</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="description"
                                onChange={handleInputChange}
                                value={employeeEducationData.description}
                                required />
                            </Col>
                        </Row>
                    </Form.Group>

                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Attachment</label>
                                <Form.Control 
                                type='file' 
                                placeholder="File"
                                name="attachment"
                                onChange={handleInputChange}
                                //value={employeeEducationData.attachment}
                                />
                            </Col>
                        </Row>
                    </Form.Group>

                    <Form.Group className='mt-2'>
                        <Row>
                            <Col className='col-md-8'>
                                <div className="col-sm-6 col-md-3 mg-t-10 mg-md-t-0">
                                <Button
                                    onClick={updateEmployeeEducationHandeler}
                                    variant="outline-primary btn-rounded btn-block"
                                >
                                Submit
                                </Button>
                                </div>
                            </Col>
                        </Row>
                    </Form.Group>
                    </form>
                </div>{/* az-content-body */}
            </div>{/* container */}
        </div>
    )
}

export default EmployeeEducation;
