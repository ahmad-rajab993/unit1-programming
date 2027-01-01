import { URL,KEY } from "./settings.js";

export async function getData(tableName){
const requestBody ={
  method:"GET",
  headers:{
    apikey: KEY
  }}
const response = await fetch(URL+tableName,requestBody)

  const data = await response.json();
  return data
}