import React, { useState, useRef, useEffect } from "react";
import ComponentsSidebar from "../shared/ComponentsSidebar";
import { Form, Col, Row, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";
import {
  useGetEmergencyContactByUUID,
  useEmergencyContactUpdateFn,
} from "../../actions/employee-actions";

export function EmergencyContact() {
  const { employee_uuid } = useParams();

  const [emergencyContactData, setEmergencyContactData] = useState({});

  const FormRef = useRef(null);

  const {
    data: getEmergencyContactByUUID,
    refetch: refetchEmergencyContactByUUID,
  } = useGetEmergencyContactByUUID(employee_uuid);

  const {
    mutate: patchEmergencyContactFn,
    isLoading: loadingEmergencyContactFn,
  } = useEmergencyContactUpdateFn();

  useEffect(() => {
    if (getEmergencyContactByUUID) {
      setEmergencyContactData(getEmergencyContactByUUID);
    }
  }, [getEmergencyContactByUUID]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEmergencyContactData({ ...emergencyContactData, [name]: value });
  };

  const updateEmergencyContactHandeler = () => {
    let FormValidity = FormRef.current.reportValidity();

    if (FormValidity === true) {
      let userData = {
        full_name: emergencyContactData.full_name,
        email: emergencyContactData.email,
        relationship: emergencyContactData.relationship,
        mobile_phone: emergencyContactData.mobile_phone,
        address1: emergencyContactData.address1,
        address2: emergencyContactData.address2,
        state: emergencyContactData.state,
        zip_code: emergencyContactData.zip_code,
        work_phone: emergencyContactData.work_phone,
        home_phone: emergencyContactData.home_phone,
        city: emergencyContactData.city,
        country: emergencyContactData.country,
      };
      console.log("ssd", emergencyContactData);
      console.log("userdta", userData);
      patchEmergencyContactFn(
        { employee_uuid, userData },
        {
          onSuccess: (response) => {
            console.log(response);
            refetchEmergencyContactByUUID();
          },
        }
      );
    }
  };

  return (
    <div>
      <div className="container d-flex p-md-0">
        <ComponentsSidebar employee_uuid={employee_uuid} />
        <div className="az-content-body pd-lg-l-40 d-flex flex-column vh-box">
          <div className="az-content-breadcrumb">
            <span>Home</span>
            <span>Employee</span>
            <span>Emergency Contact</span>
          </div>
          <h2 className="az-content-title">Emergency Contact</h2>
          <form ref={FormRef}>
            <Form.Group>
              <Row>
                <Col className="col-md-8">
                  <label>Full Name</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="full_name"
                    onChange={handleInputChange}
                    value={emergencyContactData.full_name}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group>
              <Row>
                <Col className="col-md-8">
                  <label>Relationship</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="relationship"
                    onChange={handleInputChange}
                    value={emergencyContactData.relationship}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group>
              <Row>
                <Col className="col-md-8">
                  <label>Home phone</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="home_phone"
                    onChange={handleInputChange}
                    value={emergencyContactData.home_phone}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group>
              <Row>
                <Col className="col-md-8">
                  <label>Work phone</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="work_phone"
                    onChange={handleInputChange}
                    value={emergencyContactData.work_phone}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group className="mt-1">
              <Row>
                <Col className="col-md-8">
                  <label>Email</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="email"
                    onChange={handleInputChange}
                    value={emergencyContactData.email}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group>
              <Row>
                <Col className="col-md-8">
                  <label>Address 1</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="address1"
                    onChange={handleInputChange}
                    value={emergencyContactData.address1}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group className="mt-2">
              <Row>
                <Col className="col-md-8">
                  <label>Address 2</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="address2"
                    onChange={handleInputChange}
                    value={emergencyContactData.address2}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group>
              <Row>
                <Col className="col-md-8">
                  <label>City</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="city"
                    onChange={handleInputChange}
                    value={emergencyContactData.city}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group>
              <Row>
                <Col className="col-md-8">
                  <label>State</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="state"
                    onChange={handleInputChange}
                    value={emergencyContactData.state}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group>
              <Row>
                <Col className="col-md-8">
                  <label>Country</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="country"
                    onChange={handleInputChange}
                    value={emergencyContactData.country}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group>
              <Row>
                <Col className="col-md-8">
                  <label>Zip Code</label>
                  <Form.Control
                    type="text"
                    placeholder="Type Text"
                    name="zip_code"
                    onChange={handleInputChange}
                    value={emergencyContactData.zip_code}
                    required
                  />
                </Col>
              </Row>
            </Form.Group>

            <Form.Group className="mt-2">
              <Row>
                <Col className="col-md-8">
                  <div className="col-sm-6 col-md-3 mg-t-10 mg-md-t-0">
                    <Button
                      onClick={updateEmergencyContactHandeler}
                      variant="outline-primary btn-rounded btn-block"
                    >
                      Submit
                    </Button>
                  </div>
                </Col>
              </Row>
            </Form.Group>
          </form>
        </div>
        {/* az-content-body */}
      </div>
      {/* container */}
    </div>
  );
}

export default EmergencyContact;
