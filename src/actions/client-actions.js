import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";



const getAllClient = async () => {
    let config = {
      method: "get",
      url: "organization/api/v1/clients/",
      headers: {
        "Content-Type": "application/json",
      },
    };
    axios.defaults.headers.common["Authorization"] = "";
    const response = await axios.request(config);
    return response?.data;
  };
  export const useGetClientList = () => {
    return useQuery(["get-all-client"], getAllClient);
  };

  

  const createNewClient = async (clientData) => {
    let config = {
      method: "post",
      url: "organization/api/v1/clients/",
      headers: {
        "Content-Type": "application/json",
      },
      data:clientData
    };
    axios.defaults.headers.common["Authorization"] = "";
    return await axios.create().request(config)
  };
  export const useCreateClient = () => {
    return useMutation(["client-register"], createNewClient);
  };


  const getClientById = async (query) => {
    let [_, id] = query.queryKey;
    let config = {
      method: "get",
      url: `organization/api/v1/clients/${id}/`,
      headers: {
        "Content-Type": "application/json",
      },
    };
    axios.defaults.headers.common["Authorization"] = "";
    const response = await axios.request(config);
    return response?.data;
  };
  export const useGetClientById = (id) => {
    return useQuery(["get-client-by-id", id], getClientById);
  };


  const clientUpdateById = async (data) => {
    let {id, clientData} = data;
    console.log('patch',clientData)
    let config = {
      method: "patch",
      url: `organization/api/v1/clients/${id}/`,
      headers: {
        "Content-Type": "application/json",
      },
      data: clientData,
    };
    return await axios.request(config);
  };
  export const useClientUpdateById = () => {
    return useMutation(["client-update"], clientUpdateById);
  };