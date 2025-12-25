import React, { useState, useRef, useEffect } from "react";
import ComponentsSidebar from "../../shared/ComponentsSidebar";
import { Form, Col, Row, Button } from "react-bootstrap";
import ToolkitProvider, {
  Search,
} from "react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit";
import { useParams } from "react-router-dom";
import { useGetEmployeeEducationByUUID } from "../../../actions/employee-actions";
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory from "react-bootstrap-table2-paginator";
import { Badge } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faEye } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const { SearchBar } = Search;


export function ListEmployeeEducation() {
  const { employee_uuid } = useParams();

  const [employeeEducationList, setEmployeeEducationList] = useState([]);

  const {
    data: getEmployeeEducationFn,
    isLoading: loadingGetEmployeeEducationFn,
  } = useGetEmployeeEducationByUUID(employee_uuid);

  console.log(getEmployeeEducationFn);

  useEffect(() => {
    if (getEmployeeEducationFn) {
      setEmployeeEducationList(getEmployeeEducationFn);
    }
  }, [getEmployeeEducationFn]);

  const columns = [
    {
      dataField: "degree",
      text: "Degree",
      sort: true,
    },
    {
      dataField: "institution",
      text: "Instituation",
      sort: true,
    },
    {
      dataField: "major",
      text: "Major",
      sort: true,
    },
    {
      dataField: "start_date",
      text: "Start Date",
      sort: true,
    },
    {
      dataField: "end_date",
      text: "End Date",
      sort: true,
    },
    {
      dataField: "action",
      text: "Action",
      sort: false,
      formatter: () => {
        return (
          <div>
            <div>
              <Link to={`/employee/employee_profile/${employee_uuid}`}>
                <FontAwesomeIcon icon={faEye} />
              </Link>{"    "}
              
              <Link to={`/employee/employee_profile/${employee_uuid}`}>
                <FontAwesomeIcon icon={faPencil} />
              </Link>
            </div>
          </div>
        );
      },
    },
  ];

  return (
    <div>
      <div className="container d-flex p-md-0">
      <ComponentsSidebar employee_uuid={employee_uuid}/>
        <div className="az-content-body pd-lg-l-40 d-flex flex-column">
          <div className="az-content-breadcrumb">
            <span>Components</span>
            <span>Tables</span>
            <span>DataTable</span>
          </div>
          <h3 className="az-content-title">Employee Education</h3>

          {/* <p className="mg-b-20">Employee Education Information & Documents.</p> */}

          <div>
            <ToolkitProvider
              keyField="id"
              loading={loadingGetEmployeeEducationFn}
              bootstrap4
              data={employeeEducationList}
              columns={columns}
              search
            >
              {(props) => (
                <div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                    <p className="mb-2 mr-2">Search in table:</p>
                    <SearchBar { ...props.searchProps } />
                    </div>
                    <Link to={`/employee/employee_education/${employee_uuid}`} className="btn btn-info btn-block btn-sm">Add Education</Link>
                  </div>
                  <BootstrapTable
                    // defaultSorted={ defaultSorted }
                    // pagination={ paginationFactory() }
                    {...props.baseProps}
                    wrapperClasses="table-responsive"
                  />
                </div>
              )}
            </ToolkitProvider>
          </div>

          <hr className="mg-y-30" />

          <div className="ht-40"></div>
        </div>
        {/* az-content-body */}
      </div>
      {/* container */}
    </div>
  );
}
export default ListEmployeeEducation;
