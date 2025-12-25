import React, { useState } from 'react'
import ComponentsClientSidebar from '../shared/ComponentsClientSidebar'
import  Table  from 'react-bootstrap/Table'
import  Button  from 'react-bootstrap/Button'
import { useGetClientList } from '../../actions/client-actions'

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faEye, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { Link, useHistory } from 'react-router-dom/cjs/react-router-dom.min'
import { useEffect } from 'react'

function Client() {
  const [clientList,setClientList] = useState([])
  const history =useHistory()
  const {data:getAllClient,isLoading} = useGetClientList()

  const handleDelete = (id)=>{
    console.log(id)
  }  

  const handleView =(id)=>{
    history.push(`/client/details/${id}`)
  }

  const handleEdit =(id)=>{
    history.push('/client/add',{rowId:id})
  }

  useEffect(() => {
    if (getAllClient) {
      setClientList(getAllClient);
    }
  }, [getAllClient]);
  return (
    <div>
      {
        isLoading?"Loading....": <div className='container d-flex p-md-0'>
        <ComponentsClientSidebar />
        <div className="az-content-body pd-lg-l-40 d-flex flex-column">
          <div className="az-content-breadcrumb">
            <span>Setting</span>
            <span>Client</span>
            <span>List</span>
          </div>
          <h3 className="az-content-title">Client</h3>

          {/* <p className="mg-b-20">Employee Education Information & Documents.</p> */}
          <div className='d-flex justify-content-end my-4 '>
            <Link to={'/client/add'}> <Button variant="outline-primary rounded">Add Client +</Button></Link>
         
          </div>

          <Table striped bordered hover variant="white">
            <thead>
              <tr>
                <th>S.no</th>
                <th>Name</th>
                <th>Company</th>
                <th>Mail</th>
                <th>Manager</th>
                <th>Phone Number</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {
                clientList.map((item,i)=>{
                  return <tr>
                  <td>{i+1}</td>
                  <td>{item.client_name}</td>
                  <td>{item.company}</td>
                  <td>{item.contact_mail}</td>
                  <td>{item.contact_manager}</td>
                  <td>{item.contact_phone_number}</td>
                  <td>
                  <span className='mx-2' style={{cursor:"pointer"}} onClick={()=>handleView(item.id)}><FontAwesomeIcon icon={faEye} /></span>
                  <span className='mx-2' style={{cursor:"pointer"}} onClick={()=>handleEdit(item.id)}><FontAwesomeIcon icon={faPencil} /></span>
                  <span className='mx-2' style={{cursor:"pointer"}} onClick={()=>handleDelete(item.id)}><FontAwesomeIcon icon={faTrashCan} /></span>
                  
                  </td>
                </tr>
                })
              }
              
            </tbody>
          </Table>

          <hr className="mg-y-30" />

          <div className="ht-40"></div>
        </div>
      </div>
      }
     
    </div>
  )
}

export default Client