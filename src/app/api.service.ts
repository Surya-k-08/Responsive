import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor() { }
  
  async commonGetCall(url:any){
    try {
      const res = await axios.get(url);
      return res;
    } catch (ex:any) {
      alert("error occurred");
      return{data:[]}
    }
  }

  async commonPostCall(url:any,data:any){
    try {
      const res = await axios.post(url,data)
      return res;
    } catch (error) {
      alert("error occurred");
      return{data:[]}
    }
  }

}
