import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";

// Employee Info Request
const employeeUpdateFn = async (employeeData) => {
  let {employee_uuid, userData} = employeeData;
  console.log('patch',userData)
  let config = {
    method: "patch",
    url: `/employee/api/v1/employee/${employee_uuid}/`,
    headers: {
      "Content-Type": "application/json",
    },
    data: userData,
  };
  return await axios.request(config);
};
export const useEmployeeUpdateFn = () => {
  return useMutation(["employee-profile-update"], employeeUpdateFn);
};

const employeeOnboardFn = async (userData) => {
  let config = {
    method: "post",
    url: `/employee/api/v1/employee_onboarding/`,
    headers: {
      "Content-Type": "application/json",
    },
    data: userData,
  };
  axios.defaults.headers.common["Authorization"] = "";
  return await axios.create().request(config);
};
export const useEmployeeOnboardFn = () => {
  return useMutation(["employee-profile-register"], employeeOnboardFn);
};

const getEmployeePositionFn = async () => {
  let config = {
    method: "get",
    url: "/employee/api/v1/employee_role_policy/",
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useEmployeePosition = () => {
  return useQuery(["get-employee-position"], getEmployeePositionFn);
};

const getEmployeeLocationFn = async () => {
  let config = {
    method: "get",
    url: "/employee/api/v1/employee_work_location/",
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useEmployeeWorkLocation = () => {
  return useQuery(["get-employee-work"], getEmployeeLocationFn);
};

const getEmployeeInfoFn = async () => {
  let config = {
    method: "get",
    url: "/employee/api/v1/employee_info/",
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useEmployeeInfo = () => {
  return useQuery(["get-employee-info"], getEmployeeInfoFn);
};


const getEmployeeByUUIDFn = async (query) => {
  let [_, employee_uuid] = query.queryKey;
  let config = {
    method: "get",
    url: `/employee/api/v1/employee/${employee_uuid}`,
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useGetEmployeeByUUID = (employee_uuid) => {
  return useQuery(["get-employee-by-uuid", employee_uuid], getEmployeeByUUIDFn);
};


const getEmployeeClientFn = async () => {
  let config = {
    method: "get",
    url: "/organization/api/v1/clients/",
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useEmployeeClient = () => {
  return useQuery(["get-employee-client"], getEmployeeClientFn);
};

const getEmployeeProjectFn = async () => {
  let config = {
    method: "get",
    url: "/organization/api/v1/projects/",
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useEmployeeProject = () => {
  return useQuery(["get-employee-project"], getEmployeeProjectFn);
};

const getEmployeeTeamsFn = async () => {
  let config = {
    method: "get",
    url: "/organization/api/v1/teams/",
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useEmployeeTeam = () => {
  return useQuery(["get-employee-team"], getEmployeeTeamsFn);
};

// Employee Personal Info Request

const getEmployeeInfoByUUIDFn = async (query) => {
  let [_, employee_uuid] = query.queryKey;
  let config = {
    method: "get",
    url: `/employee/api/v1/employee_personal_info/${employee_uuid}`,
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useGetEmployeeInfoByUUID = (employee_uuid) => {
  return useQuery(["get-employee-info-by-uuid", employee_uuid], getEmployeeInfoByUUIDFn);
};

const employeeInfoUpdateFn = async (employeeData) => {
  let {employee_uuid, userData} = employeeData;
  console.log('patch',userData)
  let config = {
    method: "patch",
    url: `/employee/api/v1/employee_personal_info/${employee_uuid}/`,
    headers: {
      "Content-Type": "application/json",
    },
    data: userData,
  };
  return await axios.request(config);
};
export const useEmployeeInfoUpdateFn = () => {
  return useMutation(["employee-profile-info-update"], employeeInfoUpdateFn);
};

// Emergency Contact Request

const getEmergencyContactByUUIDFn = async (query) => {
  let [_, employee_uuid] = query.queryKey;
  let config = {
    method: "get",
    url: `/employee/api/v1/emergency_contact_info/${employee_uuid}`,
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useGetEmergencyContactByUUID = (employee_uuid) => {
  return useQuery(["get-emergency-contact-by-uuid", employee_uuid], getEmergencyContactByUUIDFn);
};

const emergencyContactUpdateFn = async (employeeData) => {
  
  let {employee_uuid, userData} = employeeData;
  console.log('patch',userData)
  let config = {
    method: "patch",
    url: `/employee/api/v1/emergency_contact_info/${employee_uuid}/`,
    headers: {
      "Content-Type": "application/json",
    },
    data: userData,
  };
  return await axios.request(config);
};
export const useEmergencyContactUpdateFn = () => {
  return useMutation(["employee-profile-info-update"], emergencyContactUpdateFn);
};

// Employee Education Request

const employeeEducationUpdateFn = async (employeeData) => {
  
  let {employee_uuid, userData} = employeeData;
  console.log('patch',userData)
  let config = {
    method: "patch",
    url: `/employee/api/v1/employee_education/${employee_uuid}/`,
    headers: {
      "Content-Type": "multipart/form-data",
    },
    data: userData,
  };
  axios.defaults.headers.common["Authorization"] = "";
  return await axios.request(config);
};
export const useEmployeeEducationUpdateFn = () => {
  return useMutation(["employee-education-update"], employeeEducationUpdateFn);
};


const getEmployeeEducationByUUIDFn = async (query) => {
  let [_, employee_uuid] = query.queryKey;
  let config = {
    method: "get",
    url: `/employee/api/v1/employee_education/?employee__employee_uuid=${employee_uuid}`,
    headers: {
      "Content-Type": "application/json",
    },
  };
  axios.defaults.headers.common["Authorization"] = "";
  const response = await axios.request(config);
  return response?.data;
};
export const useGetEmployeeEducationByUUID = (employee_uuid) => {
  return useQuery(["get-employee-education-by-uuid", employee_uuid], getEmployeeEducationByUUIDFn);
};