
import commonAPI from "./commonAPI";
import SERVER_URL from "./SERVER_URL";

export const loginAPI=async(reqBody)=>{
  return await commonAPI("POST",`${SERVER_URL}/login`,reqBody)
}
export const addRoomAPI=async(reqBody,reqHeader)=>{
  return await commonAPI("POST",`${SERVER_URL}/add-room`,reqBody,reqHeader)
}

export const getRoomAPI=async()=>{
  return await commonAPI("GET",`${SERVER_URL}/get-room`,{})
}
export const getOneRoomAPI=async(id)=>{
  return await commonAPI("GET",`${SERVER_URL}/get-Oneroom/${id}`,{})
}
export const deleteRoomAPI=async(id,reqHeader)=>{
  return await commonAPI("DELETE",`${SERVER_URL}/delete-room/${id}`,{},reqHeader)
}

