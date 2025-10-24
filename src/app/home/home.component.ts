import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet,CommonModule,FormsModule,ReactiveFormsModule,HttpClientModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  propertyList:any;
  propertyDetails:any;
  propertyDetailsForm:any;
  
 
  constructor(public apiservice:ApiService, public modalService: NgbModal,public router:Router){}
  ngOnInit(){
   this.getProperties();

   this.propertyDetailsForm = new FormGroup({
    propertyName:new FormControl('',[Validators.required]),
    addressDetails: new FormControl('',[Validators.required]),
    facilities: new FormControl('',[Validators.required]),
    propertyDescription: new FormControl('',[Validators.required]),
    propertyPolicy: new FormControl('',[Validators.required]),
    photos: new FormControl('',[Validators.required]),
    propertyContactDetails: new FormGroup({
      contactOne: new FormControl('',[Validators.required]),
      contactTwo: new FormControl(''),
      emailID : new FormControl('',[Validators.required]),
      website : new FormControl('')
    })



   })
  }

  async getProperties(){
    const res = await this.apiservice.commonGetCall(`http://localhost:4199/Admin/GetProperties`);
    this.propertyList = res.data;
  }

  async openPropertyPopUp(id:number,PropertyPopUp:any){
    await Promise.all([
      this.apiservice.commonGetCall(`http://localhost:4199/Admin/GetPropertiesByID?ID=${id}`),
      this.apiservice.commonGetCall(`http://localhost:4199/Admin/GetPhotosByPropertyID?ID=${id}`)
    ]).then((values)=> {
      this.propertyDetails = {
        details:values[0].data[0],
        photos:values[1].data
      };
      this.propertyDetails.details["propertyContactDetails"] = JSON.parse(this.propertyDetails.details["propertyContactDetails"]);
      console.log("property Details", this.propertyDetails);
      console.log("photo",this.propertyDetails.photos);
    });
    this.modalService.open(PropertyPopUp, { centered: true, scrollable: true, size: 'xl', backdrop: 'static' });
  }

  ysera(){
    this.router.navigate(['/ysera'])
  }
  




}
