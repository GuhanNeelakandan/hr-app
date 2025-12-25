import React, { Component } from 'react'
import { Link, withRouter } from 'react-router-dom'

export  class ComponentsSidebar extends Component {
  render() {
    return (
      <div>
        <div className="az-content-left az-content-left-components">
          <div className="component-item">
            <label>Employee</label>
            <nav className="nav flex-column mt-3">
              <Link to={`/employee/employee_profile/${this.props.employee_uuid}`} className={ this.isPathActive('/employee/employee_profile') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Employee Profile</Link>
              <Link to={`/employee/personal_info/${this.props.employee_uuid}`} className={ this.isPathActive('/employee/personal_info') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Personal Info</Link>
              <Link to={`/employee/list_employee_education/${this.props.employee_uuid}`} className={ this.isPathActive('/employee/employee_education') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Employee Education</Link>
              <Link to={`/employee/employee_certification/${this.props.employee_uuid}`} className={ this.isPathActive('/employee/employee_certification') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Employee Certification</Link>
              <Link to={`/employee/employee_passport/${this.props.employee_uuid}`} className={ this.isPathActive('/employee/employee_passport') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Employee Passport</Link>
              <Link to={`/employee/employee_visa/${this.props.employee_uuid}`} className={ this.isPathActive('/employee/employee_visa') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Employee visa</Link>
              <Link to={`/employee/bank_details/${this.props.employee_uuid}`} className={ this.isPathActive('/employee/bank_details') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Bank Details</Link>
              <Link to={`/employee/emergency_contact/${this.props.employee_uuid}`} className={ this.isPathActive('/employee/emergency_contact') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Emergency Contact</Link>
            </nav>            
          </div>{/* component-item */}

        </div>{/* az-content-left */}
      </div>
    )
  }

  isPathActive(path) {
    return this.props.location.pathname.startsWith(path);
  }
}

export default withRouter(ComponentsSidebar)
