import React, { Component, Suspense, lazy } from 'react'
import { Switch, Route, Redirect } from 'react-router-dom'


const Dashboard = lazy(() => import('./dashboard/Dashboard'))
const Client = lazy(() => import('./client/Client'))
const ClientAdd = lazy(() => import('./client/AddClient'))
const ClientDetails = lazy(() => import('./client/ClientDetails'))
const Company = lazy(() => import('./company/Company'))

const EmployeeProfile = lazy(() => import('./employee/EmployeeProfile'))
const EmergencyContact = lazy(() => import('./employee/EmergencyContact'))
const UserOnboard = lazy(() => import('./user-onboard/UserOnboard'))

const BankDetails = lazy(() => import('./employee/BankDetails'))

const PersonalInfo = lazy(() => import('./employee/PersonalInfo'))

const ListEmployeeEducation = lazy(() => import('./employee/Education/ListEmployeeEducation'))
const EmployeeEducation = lazy(() => import('./employee/Education/EmployeeEducation'))

const EmployeeCertification = lazy(() => import('./employee/EmployeeCertification'))
const EmployeePassport = lazy(() => import('./employee/EmployeePassport'))
const EmployeeVisa = lazy(() => import('./employee/Employeevisa'))
const Email = lazy(() => import('./apps/Email'))
const Chat = lazy(() => import('./apps/Chat'))
const Calendar = lazy(() => import('./apps/Calendar'))
const Contacts = lazy(() => import('./apps/Contacts'))

const Profile = lazy(() => import('./general-pages/Profile'))
const Invoice = lazy(() => import('./general-pages/Invoice'))
const Signin = lazy(() => import('./general-pages/Signin'))
const Signup = lazy(() => import('./general-pages/Signup'))
const Page404 = lazy(() => import('./general-pages/Page404'))


const Spinners = lazy(() => import('./ui-elements/Spinners'))


export class AppRoutes extends Component {
  render() {
    return (
      <Suspense fallback=''>
        <Switch>
          <Route exact path="/">
            <Redirect to="/dashboard"></Redirect>
          </Route>
          <Route exact path="/dashboard" component={ Dashboard } />

          <Route exact path="/employee/employee_profile/:employee_uuid" component={ EmployeeProfile } />
          <Route exact path="/employee/personal_info/:employee_uuid" component={ PersonalInfo } />

          <Route exact path="/employee/list_employee_education/:employee_uuid" component={ ListEmployeeEducation } />
          <Route exact path="/employee/employee_education/:employee_uuid" component={ EmployeeEducation } />
          
          <Route exact path="/employee/employee_certification/:employee_uuid" component={ EmployeeCertification } />
          <Route exact path="/employee/employee_passport/:employee_uuid" component={ EmployeePassport } />
          <Route exact path="/employee/employee_visa/:employee_uuid" component={ EmployeeVisa } />
          <Route exact path="/employee/bank_details/:employee_uuid" component={ BankDetails} />
          <Route exact path="/employee/emergency_contact/:employee_uuid" component={ EmergencyContact } />


          <Route exact path="/user/onboard" component={ UserOnboard } />
          <Route exact path="/client/onboard" component={ Client } />
          <Route exact path="/client/add" component={ ClientAdd} />
          <Route exact path="/client/details/:id" component={ ClientDetails} />
          <Route exact path="/company" component={ Company } />
          

          
          
          
          
          
          
          <Route exact path="/apps/email" component={ Email } />
          <Route exact path="/apps/chat" component={ Chat } />
          <Route exact path="/apps/calendar" component={ Calendar } />
          <Route exact path="/apps/contacts" component={ Contacts } />

          <Route exact path="/general-pages/profile" component={ Profile } />
          <Route exact path="/general-pages/invoice" component={ Invoice } />
          <Route exact path="/general-pages/signin" component={ Signin } />
          <Route exact path="/general-pages/signup" component={ Signup } />
          <Route exact path="/general-pages/page-404" component={ Page404 } />

          
          <Route exact path="/ui-elements/spinners" component={ Spinners } />

        </Switch>
      </Suspense>
    )
  }
}

export default AppRoutes
