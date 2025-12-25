import React, { Component, useState, useRef } from "react";
import ComponentsSidebar from "../shared/ComponentsSidebar";
import { Form, Col, Row, Button, FormGroup, Modal } from "react-bootstrap";
import "./stepper.css";
import { useEmployeeOnboardFn } from "../../actions/employee-actions";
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

export function UserOnboard() {
  const step1FormRef = useRef(null);
  const step2FormRef = useRef(null);

  const history = useHistory();

  const { data: getEmployeePosition } = useEmployeePosition();

  const { data: getEmployeeWorkLocation } = useEmployeeWorkLocation();

  const { data: getEmployeeInfo } = useEmployeeInfo();

  const { data: getEmployeeClient } = useEmployeeClient();

  const { data: getEmployeeProject } = useEmployeeProject();

  const { data: getEmployeeTeam } = useEmployeeTeam();

  const { mutate: postEmployeeOnboard } = useEmployeeOnboardFn();

  const [showModal, setShowModal] = useState(false);

  const handleModalOpen = () => {
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
  };

  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    let stepFormValidity = step1FormRef.current.reportValidity();
    if (stepFormValidity === true) {
      setCurrentStep(currentStep + 1);
    }
  };

  const [employeeProfileData, setemployeeProfileData] = useState({
    title: "",
    first_name: "",
    middle_name: "",
    last_name: "",
    work_email: "",
    position_name: "",
    work_phone: "",
    work_location: "",
    employee_start_date: "",
    onboarding_mentor: "",
    direct_manager: "",
    employee_number: "",
    skills: "",
    clients: "",
    projects: "",
    teams: "",
  });

  console.log("ddd", employeeProfileData);

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleFormSubmit = async () => {
    let stepFormValidity = step2FormRef.current.reportValidity();
    if (stepFormValidity === true) {
        //Perform form submission logic here
        try {
        let final_data = {
            title: employeeProfileData.title || null,
            first_name: employeeProfileData.first_name,
            middle_name: employeeProfileData.middle_name,
            last_name: employeeProfileData.last_name,
            work_email: employeeProfileData.work_email,
            position_name: employeeProfileData.position_name || null,
            work_phone: employeeProfileData.work_phone,
            work_location: employeeProfileData.work_location,
            employee_start_date: employeeProfileData.employee_start_date,
            onboarding_mentor: employeeProfileData.onboarding_mentor || null,
            direct_manager: employeeProfileData.direct_manager || null,
            employee_number: employeeProfileData.employee_number,
            skills: employeeProfileData.skills,
            clients: employeeProfileData.clients || null,
            projects: employeeProfileData.projects || null,
            teams: employeeProfileData.teams || null,
        };
        console.log("values", final_data);

        postEmployeeOnboard(final_data, {
            onSuccess: (response) => {
            history.push("/home");
            },
        });
        } catch (error) {
        console.error(error);
        }
    }
  };

  const renderStepComponent = () => {
    switch (currentStep) {
      case 1:
        return (
          <EmployeeBasicForm
            step1FormRef={step1FormRef}
            employeeProfileData={employeeProfileData}
            setemployeeProfileData={setemployeeProfileData}
            getEmployeePosition={getEmployeePosition}
            title={Title}
            getEmployeeWorkLocation={getEmployeeWorkLocation}
          />
        );
      case 2:
        return (
          <EmployeeDetailForm
            step2FormRef={step2FormRef}
            employeeProfileData={employeeProfileData}
            setemployeeProfileData={setemployeeProfileData}
            handleFormSubmit={handleFormSubmit}
            getEmployeeInfo={getEmployeeInfo}
            getEmployeeClient={getEmployeeClient}
            getEmployeeProject={getEmployeeProject}
            getEmployeeTeam={getEmployeeTeam}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="container d-flex p-md-0">
        <ComponentsSidebar />
        <div className="az-content-body pd-lg-l-40 d-flex flex-column vh-box">
          <div className="az-content-breadcrumb">
            <span>Home</span>
            <span>User</span>
            <span>OnBoard</span>
          </div>
          <h2 className="az-content-title">User-OnBoard</h2>
          <div className="col-md-2">
            <Button variant="primary" onClick={handleModalOpen}>
              <i className="typcn typcn-plus"></i> Add Employee
            </Button>
          </div>
          <Modal
            show={showModal}
            onHide={handleModalClose}
            Style={"max-width:60%;"}
          >
            <Modal.Header closeButton>
              <div className="card-header d-flex justify-content-center">
                <div className="bar-container mt-2 mb-2">
                  <div className="step-wizard" Style={"width:370px;"}>
                    <div className={`step ${currentStep >= 1 ? "active" : ""}`}>
                      <span className="circle">1</span>
                    </div>
                    <div
                      className={`middle-line ${
                        currentStep >= 2 ? "active" : ""
                      }`}
                    ></div>
                    <div className={`step ${currentStep >= 2 ? "active" : ""}`}>
                      <span className="circle">2</span>
                    </div>
                  </div>
                </div>
              </div>
            </Modal.Header>
            <Modal.Body>
              <div className="card">
                <div className="card-body">
                  <div className="form-wizard">
                    {/* <MultiStep showNavigation={true} className="my-class" steps={steps} /> */}
                    <div>{renderStepComponent()}</div>
                  </div>
                </div>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <div className="card-footer">
                <div className="container d-flex justify-content-end mt-4 mb-4 ">
                  {/* Navigation buttons */}
                  {currentStep > 1 && (
                    <button
                      className="btn btn-outline-secondary-cm"
                      onClick={handlePrevious}
                    >
                      Previous
                    </button>
                  )}
                  {currentStep < 2 && (
                    <button className="btn-secondary btn" onClick={handleNext}>
                      Next
                    </button>
                  )}
                  {currentStep === 2 && (
                    <button
                      className="btn-secondary btn"
                      onClick={handleFormSubmit}
                      type="button"
                    >
                      Submit
                    </button>
                  )}
                  {/* Display table on the final step */}
                </div>
              </div>
            </Modal.Footer>
          </Modal>
        </div>
        {/* az-content-body */}
      </div>
      {/* container */}
    </div>
  );
}

export function EmployeeBasicForm(props) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    props.setemployeeProfileData({
      ...props.employeeProfileData,
      [name]: value,
    });
  };

  const employeeSelectChangeHandler = (e) => {
    const selectedIndex = e.target.selectedIndex;
    // const selectedOptionLabel = e.target.options[selectedIndex].label;
    const selectName = e.target.name;
    const selectValue = e.target.options[selectedIndex].value;

    props.setemployeeProfileData({
      ...props.employeeProfileData,
      [selectName]: selectValue,
    });
  };

  return (
    <section
      className="content container-fluid"
      Style={"overflow: hidden; border:none;"}
    >
      <h4 className="mb-4">PROFILE</h4>
      <form ref={props.step1FormRef}>
        <div className="row">
          <div className="col-md-6">
            <Form.Group>
              <label className="col-form-label">
                Title
                <span className="text-danger">*</span>
              </label>
              <Form.Select
                name="title"
                value={props.employeeProfileData.title}
                onChange={employeeSelectChangeHandler}
                required
              >
                <option value="">Select Title</option>
                {props.title?.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <label className="col-form-label">
                First Name <span className="text-danger">*</span>
              </label>
              <Form.Control
                type="text"
                placeholder="Type Text"
                name="first_name"
                onChange={handleInputChange}
                value={props.employeeProfileData.first_name}
                required
              />
            </Form.Group>
            <Form.Group></Form.Group>
            <Form.Group>
              <label className="col-form-label">
                Last Name <span className="text-danger">*</span>
              </label>
              <Form.Control
                type="text"
                placeholder="Type Text"
                name="last_name"
                onChange={handleInputChange}
                value={props.employeeProfileData.last_name}
                required
              />
            </Form.Group>
            <Form.Group>
              <div class="row">
                <div className="col-md-6"></div>
                <Form.Group>
                  <label className="col-form-label">
                    Work Phone<span className="text-danger">*</span>
                  </label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="work_phone"
                    onChange={handleInputChange}
                    value={props.employeeProfileData.work_phone}
                    required
                  />
                </Form.Group>
              </div>
              <Form.Group>
                <Row>
                  <Col className="col-md-14">
                    <label className="col-form-label">Start Date</label>
                    <span className="text-danger">*</span>
                    <Form.Control
                      type="date"
                      name="employee_start_date"
                      onChange={handleInputChange}
                      value={props.employeeProfileData.employee_start_date}
                      required
                    />
                  </Col>
                </Row>
              </Form.Group>
            </Form.Group>
          </div>

          <div className="col-md-6">
            <Form.Group>
              <Row>
                <Col className="col-md-14">
                  <label className="col-form-label">Position</label>
                  <span className="text-danger">*</span>

                  <Form.Select
                    name="position_name"
                    value={props.employeeProfileData.position_name}
                    onChange={employeeSelectChangeHandler}
                    required
                  >
                    <option value="">Select Position</option>
                    {props.getEmployeePosition?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.position_name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              </Row>
              <Form.Group>
                <Col className="col-md-14">
                  <label className="col-form-label">Middle Name</label>
                </Col>
              </Form.Group>
              <Form.Control
                type="text"
                placeholder="Type Text"
                name="middle_name"
                onChange={handleInputChange}
                value={props.employeeProfileData.middle_name}
              />

              <label className="col-form-label">
                Work Email <span className="text-danger">*</span>
              </label>
              <Form.Control
                type="text"
                placeholder="Phone Number"
                name="work_email"
                onChange={handleInputChange}
                value={props.employeeProfileData.work_email}
                required
              />
              <label className="col-form-label">
                Work Location <span className="text-danger">*</span>
              </label>
              <Form.Select
                name="work_location"
                value={props.employeeProfileData.work_location}
                onChange={employeeSelectChangeHandler}
                required
              >
                <option value="">Select Location</option>
                {props.getEmployeeWorkLocation?.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.location_name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </div>
        </div>
      </form>
    </section>
  );
}

export function EmployeeDetailForm(props) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    props.setemployeeProfileData({
      ...props.employeeProfileData,
      [name]: value,
    });
  };

  const employeeSelectChangeHandler = (e) => {
    const selectedIndex = e.target.selectedIndex;
    // const selectedOptionLabel = e.target.options[selectedIndex].label;
    const selectName = e.target.name;
    const selectValue = e.target.options[selectedIndex].value;

    props.setemployeeProfileData({
      ...props.employeeProfileData,
      [selectName]: selectValue,
    });
  };

  return (
    <section
      className="content container-fluid"
      Style={"overflow: hidden; border:none;"}
    >
      <h4 className="mb-4">ENTITY INFORMATION</h4>
      <form ref={props.step2FormRef}>
        <div className="row">
          <div className="col-md-6">
            <Form.Group>
              <Row>
                <Col className="col-md-14">
                  <label className="col-form-label">
                    OnBoarding Mentor
                  </label>
                  <Form.Select
                    name="onboarding_mentor"
                    value={props.employeeProfileData.onboarding_mentor}
                    onChange={employeeSelectChangeHandler}
                  >
                    <option value="">Select Mentor</option>
                    {props.getEmployeeInfo?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.first_name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              </Row>
            </Form.Group>
            <Form.Group>
              <Row>
                <Col className="col-md-14">
                  <label className="col-form-label">Employee Number <span className="text-danger">*</span></label>
                  <Form.Control
                    type="text"
                    name="employee_number"
                    placeholder="Employee Number"
                    value={props.employeeProfileData.employee_number}
                    onChange={handleInputChange}
                    required
                  />
                </Col>
              </Row>
              <Row>
                <Col className="col-md-14">
                  <label className="col-form-label">Client</label>
                  <Form.Select
                    name="clients"
                    value={props.employeeProfileData.clients}
                    onChange={employeeSelectChangeHandler}
                  >
                    <option value="">Select Client</option>
                    {props.getEmployeeClient?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.client_name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              </Row>
            </Form.Group>

            <Form.Group>
              <Row>
                <Col className="col-md-14">
                  <label className="col-form-label">Project</label>
                  <Form.Select
                    name="projects"
                    value={props.employeeProfileData.projects}
                    onChange={employeeSelectChangeHandler}
                  >
                    <option value="">Select Project</option>
                    {props.getEmployeeProject?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.project_name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              </Row>
            </Form.Group>
          </div>

          <div className="col-md-6">
            <Form.Group className="mb-6">
              <Row>
                <Col className="col-md-14">
                  <label className="col-form-label">Direct Manager</label>
                  <Form.Select
                    name="direct_manager"
                    value={props.employeeProfileData.direct_manager}
                    onChange={employeeSelectChangeHandler}
                  >
                    <option value="">Select Manager</option>
                    {props.getEmployeeInfo?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.first_name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              </Row>
              <Col className="col-md-14">
                <label className="col-form-label">Skills</label>
                <Form.Control
                  type="text"
                  name="skills"
                  value={props.employeeProfileData.skills}
                  onChange={handleInputChange}
                />
              </Col>
              <Row>
                <Col className="col-md-14">
                  <label className="col-form-label">Team</label>
                  <Form.Select
                    name="teams"
                    value={props.employeeProfileData.teams}
                    onChange={employeeSelectChangeHandler}
                  >
                    <option value="">Select Team</option>
                    {props.getEmployeeTeam?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.team_name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              </Row>
            </Form.Group>
          </div>
        </div>
      </form>
    </section>
  );
}

export default UserOnboard;
