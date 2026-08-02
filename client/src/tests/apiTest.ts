import { ApiService } from "../services/apiService/apiService.ts";
const service = new ApiService('127.0.0.1', 5050);

console.log(service.getValues());