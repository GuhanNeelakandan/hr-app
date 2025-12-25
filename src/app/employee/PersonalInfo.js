import React, { useState, useEffect, useRef } from 'react';
import ComponentsSidebar from '../shared/ComponentsSidebar';
import { Form, Col, Row, Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { useGetEmployeeInfoByUUID, useEmployeeInfoUpdateFn } from '../../actions/employee-actions';
import { Gender, MaritialStatus } from "../../Constance";

export function PersonalInfo() {

    const { employee_uuid } = useParams();

    const FormRef = useRef(null);

    const [employeeProfileInfoData, setEmployeeProfileInfoData] = useState({});

    const { data: getEmployeeInfoByUUID, refetch: refetchEmployeeInfoByUUID } = useGetEmployeeInfoByUUID(employee_uuid);

    const {
        mutate: patchEmployeeInfoFn,
        isLoading: createEmployeePostLoading,
    } = useEmployeeInfoUpdateFn();

    useEffect(() => {
        if (getEmployeeInfoByUUID) {
            setEmployeeProfileInfoData(getEmployeeInfoByUUID);
        }
      }, 
    [getEmployeeInfoByUUID]);

    console.log("qqquuid",getEmployeeInfoByUUID)

    const updateEmployeeInfoHandeler = () => {
        let FormValidity = FormRef.current.reportValidity();

        if (FormValidity === true) {
            let userData = {
                personal_email: employeeProfileInfoData.personal_email,
                address2: employeeProfileInfoData.address2,
                gender: employeeProfileInfoData.gender,
                home_phone: employeeProfileInfoData.home_phone,
                state: employeeProfileInfoData.state,
                address1: employeeProfileInfoData.address1,
                city: employeeProfileInfoData.city,
                marital_status: employeeProfileInfoData.marital_status,
                nationality: employeeProfileInfoData.nationality,
                zip_code: employeeProfileInfoData.zip_code,
                mobile_phone: employeeProfileInfoData.mobile_phone,
                date_of_birth: employeeProfileInfoData.date_of_birth,
                country: employeeProfileInfoData.country
              }
              console.log('ssd', employeeProfileInfoData)
            console.log('userdta',userData)
              patchEmployeeInfoFn({employee_uuid, userData}, {
                onSuccess: (response) => {
                    console.log(response)
                    refetchEmployeeInfoByUUID();
                },
            });
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEmployeeProfileInfoData({ ...employeeProfileInfoData, [name]: value });
    };

    const employeeSelectChangeHandler = (e) => {
        const selectedIndex = e.target.selectedIndex;
        const selectName = e.target.name;
        const selectValue = e.target.options[selectedIndex].value;
        console.log(selectValue)
        setEmployeeProfileInfoData({
          ...employeeProfileInfoData,
          [selectName]: selectValue,
        });
    };
    
    return (
        <div>
            <div className="container d-flex p-md-0">
                <ComponentsSidebar employee_uuid={employee_uuid}/>
                <div className="az-content-body pd-lg-l-40 d-flex flex-column vh-box">
                    <div className="az-content-breadcrumb">
                        <span>Home</span>
                        <span>Employee</span>
                        <span>Profile</span>
                    </div>
                    <h2 className="az-content-title">Employee Profile</h2>
                    <form ref={FormRef}>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Date Of Birth</label>
                                <Form.Control 
                                type="date"
                                placeholder="Type Text"
                                name="date_of_birth"
                                onChange={handleInputChange}
                                value={employeeProfileInfoData.date_of_birth}
                                required
                                />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Address1</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="address1"
                                onChange={handleInputChange}
                                value={employeeProfileInfoData.address1}
                                required
                                />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Address2</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="address2"
                                onChange={handleInputChange}
                                value={employeeProfileInfoData.address2}
                                />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>City</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="city"
                                onChange={handleInputChange}
                                value={employeeProfileInfoData.city}
                                required
                                />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>State</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="state"
                                onChange={handleInputChange}
                                value={employeeProfileInfoData.state}
                                required
                                />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Zip Code</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="zip_code"
                                onChange={handleInputChange}
                                value={employeeProfileInfoData.zip_code}
                                required
                                />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Country</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="country"
                                onChange={handleInputChange}
                                value={employeeProfileInfoData.country}
                                required
                                />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Nationality</label>
                                <Form.Control
                                 type="text"
                                 placeholder="Type Text"
                                 name="nationality" 
                                 onChange={handleInputChange}
                                 value={employeeProfileInfoData.nationality}
                                 required
                                 />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Home Phone</label>
                                <Form.Control
                                 type="text"
                                 placeholder="Type Text"
                                 name="home_phone" 
                                 onChange={handleInputChange}
                                 value={employeeProfileInfoData.home_phone}
                                 required
                                 />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Mobile Phone</label>
                                <Form.Control 
                                type="text"
                                placeholder="Type Text"
                                name="mobile_phone" 
                                onChange={handleInputChange}
                                value={employeeProfileInfoData.mobile_phone}
                                required
                                />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Personal eMail</label>
                                <Form.Control 
                                type="email"
                                placeholder="Type Text"
                                name="personal_email"
                                onChange={handleInputChange}
                                value={employeeProfileInfoData.personal_email}
                                required
                                />
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Gender</label>
                                <Form.Select
                                    name="gender"
                                    onChange={employeeSelectChangeHandler}
                                    value={employeeProfileInfoData.gender}
                                    required
                                >
                                    <option value="">Select Gender</option>
                                    {Gender?.map((option) => (
                                    <option key={option.id} value={option.id}>
                                        {option.name}
                                    </option>
                                    ))}
                                </Form.Select>
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group>
                        <Row>
                            <Col className='col-md-8'>
                                <label>Maritial Status</label>
                                <Form.Select
                                    name="marital_status"
                                    onChange={employeeSelectChangeHandler}
                                    value={employeeProfileInfoData.marital_status}
                                    required
                                >
                                    <option value="">Select Maritial Status</option>
                                    {MaritialStatus?.map((option) => (
                                    <option key={option.id} value={option.id}>
                                        {option.name}
                                    </option>
                                    ))}
                                </Form.Select>
                            </Col>
                        </Row>
                    </Form.Group>
                    <Form.Group className='mt-2'>
                        <Row>
                            <Col className='col-md-8'>
                                <div className="col-sm-6 col-md-3 mg-t-10 mg-md-t-0">
                                <Button onClick={updateEmployeeInfoHandeler} variant="outline-primary btn-rounded btn-block">Submit</Button>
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

export default PersonalInfo;
