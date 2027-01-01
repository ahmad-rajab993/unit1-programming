import { URL, KEY } from "./settings.js";

export async function sendRequest(tableName, method, body = "", params = "") {
  let request=  {
      method: method,
      headers: {
        apikey: KEY,
        "Content-Type": "application/json",
        Prefer:"return=representation"
      },
      
    };
  if (body) {
    request = { ...request , body}}
    const response = await fetch(URL + tableName + params,request);
    return await response.json();

}
