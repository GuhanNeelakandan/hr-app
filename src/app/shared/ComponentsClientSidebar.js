import React, { Component } from 'react'
import { Link, withRouter } from 'react-router-dom'

export class ComponentsClientSidebar extends Component {
    render() {
      console.log(this.props.location.pathname)
      return (
        <div>
          <div className="az-content-left az-content-left-components">
            <div className="component-item">
              <label>Client</label>
              <nav className="nav flex-column mt-3">
                <Link to={`/company`} className={ this.isPathActive('/company') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Company</Link>
                <Link className={ this.isPathActive('/project') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Project</Link>
                <Link to={`/client/onboard`} className={ this.isPathActive('/client/onboard') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Client</Link>
                <Link className={ this.isPathActive('/team') ? "py-2 px-3 nav-link active active-color" : "py-2 px-3 nav-link" }>Team</Link>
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

  
export default withRouter(ComponentsClientSidebar)
  