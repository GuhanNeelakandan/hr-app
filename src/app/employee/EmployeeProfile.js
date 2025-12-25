import React, { useState, useRef, useEffect } from 'react';
import ComponentsSidebar from '../shared/ComponentsSidebar';
import { Form, Col, Row, Button, Modal } from 'react-bootstrap';
import { useEmployeeUpdateFn, useGetEmployeeByUUID } from '../../actions/employee-actions';
import { useParams } from 'react-router-dom';
import { useHistory } from "react-router-dom";
import {
    useEmployeePosition,
    useEmployeeWorkLocation,
    useEmployeeInfo,
    useEmployeeClient,
    useEmployeeProject,
    useEmployeeTeam,
} from "../../actions/employee-actions";
import { Title } from "../../Constance";

export function EmployeeProfile() {

    const { employee_uuid } = useParams();

    const [employeeProfileData, setEmployeeProfileData] = useState({});

    const FormRef = useRef(null);

    const history = useHistory();

    const { data: getEmployeePosition } = useEmployeePosition();

    const { data: getEmployeeWorkLocation } = useEmployeeWorkLocation();

    const { data: getEmployeeInfo } = useEmployeeInfo();

    const { data: getEmployeeClient } = useEmployeeClient();

    const { data: getEmployeeProject } = useEmployeeProject();

    const { data: getEmployeeTeam } = useEmployeeTeam();

    const { data: getEmployeeByUUID, refetch: refetchEmployeeByUUID } = useGetEmployeeByUUID(employee_uuid);

    const {
        mutate: patchEmployeeFn,
        isLoading: createEmployeePostLoading,
    } = useEmployeeUpdateFn();

    useEffect(() => {
        if (getEmployeeByUUID) {
            setEmployeeProfileData(getEmployeeByUUID);
        }
      }, 
    [getEmployeeByUUID]);

    const updateEmployeeHandeler = () => {
        let FormValidity = FormRef.current.reportValidity();

        if (FormValidity === true) {
            let userData = {
                title: employeeProfileData.title,
                first_name: employeeProfileData.first_name,
                middle_name: employeeProfileData.middle_name,
                last_name: employeeProfileData.last_name,
                work_email: employeeProfileData.work_email,
                position: employeeProfileData.position,
                work_phone: employeeProfileData.work_phone,
                work_location: employeeProfileData.work_location,
                employee_start_date: employeeProfileData.employee_start_date,
                employment_status: employeeProfileData.employment_status,
                onboarding_mentor: employeeProfileData.onboarding_mentor,
                direct_manager: employeeProfileData.direct_manager,
                employee_number: employeeProfileData.employee_number,
                skills: employeeProfileData.skills,
                clients: employeeProfileData.clients,
                company: employeeProfileData.company,
                projects: employeeProfileData.projects,
                teams: employeeProfileData.teams,
            };

            patchEmployeeFn({employee_uuid, userData}, {
                onSuccess: (response) => {
                    console.log(response)
                    refetchEmployeeByUUID();
                },
            });
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEmployeeProfileData({ ...employeeProfileData, [name]: value });
    };

    const employeeSelectChangeHandler = (e) => {
        const selectedIndex = e.target.selectedIndex;
        const selectName = e.target.name;
        const selectValue = e.target.options[selectedIndex].value;
        console.log(selectValue)
        setEmployeeProfileData({
          ...employeeProfileData,
          [selectName]: selectValue,
        });
    };

    return (
        <div>
            <div className="container d-flex p-md-0">
                <ComponentsSidebar employee_uuid={employee_uuid}/>
                <div className="az-content-body pd-lg-l-40 d-flex flex-column  vh-box">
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
                                    <label>Title</label>
                                    <Form.Select
                                        name="title"
                                        value={employeeProfileData.title}
                                        onChange={employeeSelectChangeHandler}
                                        required
                                    >
                                        <option value="">Select Title</option>
                                        {Title?.map((option) => (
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
                                    <label>First Name</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="first_name"
                                        onChange={handleInputChange}
                                        value={employeeProfileData.first_name}
                                        required
                                    />
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Middle Name</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="middle_name"
                                        onChange={handleInputChange}
                                        value={employeeProfileData.middle_name}
                                        required
                                    />
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Last Name</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="last_name"
                                        onChange={handleInputChange}
                                        value={employeeProfileData.last_name}
                                        required
                                    />
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Work Email</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="work_email"
                                        onChange={handleInputChange}
                                        value={employeeProfileData.work_email}
                                        required
                                    />
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group >
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Position</label>
                                    <Form.Select
                                        name="position"
                                        value={employeeProfileData.position_policy}
                                        onChange={employeeSelectChangeHandler}
                                        required
                                    >
                                        <option value="">Select Position</option>
                                        {getEmployeePosition?.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.position_name}
                                        </option>
                                        ))}
                                    </Form.Select>
                                </Col>
                            </Row>
                        </Form.Group>
                        <Form.Group className='mt-1'>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Work Phone</label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Type Text"
                                        name="work_phone"
                                        onChange={handleInputChange}
                                        value={employeeProfileData.work_phone}
                                        required
                                    />
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Work Location</label>
                                    <Form.Select
                                        name="work_location"
                                        value={employeeProfileData.work_location}
                                        onChange={employeeSelectChangeHandler}
                                        required
                                    >
                                        <option value="">Select Location</option>
                                        {getEmployeeWorkLocation?.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.location_name}
                                        </option>
                                        ))}
                                    </Form.Select>
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Start Date</label>
                                    <Form.Control
                                    type="date"
                                    name="employee_start_date"
                                    onChange={handleInputChange}
                                    value={employeeProfileData.employee_start_date}
                                    required
                                    />
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>OnBoarding Mentor</label>
                                    <Form.Select
                                        name="onboarding_mentor"
                                        value={employeeProfileData.onboarding_mentor}
                                        onChange={employeeSelectChangeHandler}
                                    >
                                        <option value="">Select Mentor</option>
                                        {getEmployeeInfo?.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.first_name}
                                        </option>
                                        ))}
                                    </Form.Select>
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group className='mt-2'>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Direct Manager</label>
                                    <Form.Select
                                        name="direct_manager"
                                        value={employeeProfileData.direct_manager}
                                        onChange={employeeSelectChangeHandler}
                                    >
                                        <option value="">Select Manager</option>
                                        {getEmployeeInfo?.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.first_name} {option.id}
                                        </option>
                                        ))}
                                    </Form.Select>
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group className='mt-2'>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Employee Number</label>
                                    <Form.Control
                                        type="text"
                                        name="employee_number"
                                        placeholder="Employee Number"
                                        value={employeeProfileData.employee_number}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Skills</label>
                                    <Form.Control
                                        type="text"
                                        name="skills"
                                        value={employeeProfileData.skills}
                                        onChange={handleInputChange}
                                    />
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group >
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Client</label>
                                    <Form.Select
                                        name="clients"
                                        value={employeeProfileData.clients}
                                        onChange={employeeSelectChangeHandler}
                                    >
                                        <option value="">Select Client</option>
                                        {getEmployeeClient?.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.client_name}
                                        </option>
                                        ))}
                                    </Form.Select>
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group className='mt-2'>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Project</label>
                                    <Form.Select
                                        name="projects"
                                        value={employeeProfileData.projects}
                                        onChange={employeeSelectChangeHandler}
                                    >
                                        <option value="">Select Project</option>
                                        {getEmployeeProject?.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.project_name}
                                        </option>
                                        ))}
                                    </Form.Select>
                                </Col>
                            </Row>
                        </Form.Group>

                        <Form.Group className='mt-2'>
                            <Row>
                                <Col className='col-md-8'>
                                    <label>Team</label>
                                    <Form.Select
                                        name="teams"
                                        value={employeeProfileData.teams}
                                        onChange={employeeSelectChangeHandler}
                                    >
                                        <option value="">Select Team</option>
                                        {getEmployeeTeam?.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.team_name}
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
                                        <Button onClick={updateEmployeeHandeler} variant="outline-primary btn-rounded btn-block">Submit</Button>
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

export default EmployeeProfile;
