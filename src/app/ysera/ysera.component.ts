import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { CommonModule } from '@angular/common';
import { SearchPipe } from '../search.pipe';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { Router } from '@angular/router';


@Component({
  selector: 'app-ysera',
  imports: [CommonModule,SearchPipe,FormsModule,ReactiveFormsModule,NgxDropzoneModule],
  templateUrl: './ysera.component.html',
  styleUrl: './ysera.component.css'
})
export class YSERAComponent {

    isOpen = false;
    color:string='';

    

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  assetList:any;
  assetData:any;
  search:any;
  assetManagementForm:any;
  filteredStates:any[]=[];
  filteredCities:any[]=[];

  selectedCountryID:any;
  selectedStateID:any;
  selectedCityID:any;
  userName = 'John';
  example = '<p>This is an </p> <h1>Example</h1> <h2>of innerHTML</h2>';
  isAgreed = true;
  isFormValid = true;
  selectedOption: string | null = null;
  num = 0;
  EnableRed="true";
  EnableBig="true"


  constructor(public apiservice:ApiService, public modalService:NgbModal,public router:Router){}

  

  ngOnInit(){
    this.getAssets();

    // this.assetManagementForm = new FormGroup({
    //   AssetName : new FormControl('',[Validators.required]),
    //   Amount : new FormControl('',[Validators.required]),
    //   ExpiryDate : new FormControl('',[Validators.required]),
    //   InvoiceURL : new FormControl('',[Validators.required]),
    //   VendorName : new FormControl('',[Validators.required])
    // })
  }

  imagePreview: string | ArrayBuffer | null = null;

onFileSelected(event: any) {
  const file = event.target.files[0];
  if (file) {
    this.assetManagementForm.patchValue({ Image: file });
    this.assetManagementForm.get('Image')?.updateValueAndValidity();
    this.previewImage(file);
  }
}

onDrop(event: DragEvent) {
  event.preventDefault();
  const file = event.dataTransfer?.files[0];
  if (file) {
    this.assetManagementForm.patchValue({ Image: file });
    this.assetManagementForm.get('Image')?.updateValueAndValidity();
    this.previewImage(file);
  }
}

onDragOver(event: DragEvent) {
  event.preventDefault();
}

onDragLeave(event: DragEvent) {
  event.preventDefault();
}

previewImage(file: File) {
  const reader = new FileReader();
  reader.onload = () => {
    this.imagePreview = reader.result;
  };
  reader.readAsDataURL(file);
}

removeImage(event: MouseEvent) {
  event.stopPropagation(); // prevent opening file input when clicking close
  this.imagePreview = null;
  this.assetManagementForm.patchValue({ Image: null });
  this.assetManagementForm.get('Image')?.updateValueAndValidity();
}


  onCountryChange(event:any){
    this.selectedCountryID = event.target.value;
    this.filteredStates = this.stateList.filter(state => state.countryID == this.selectedCountryID);
    // this.selectedStateID = '';
    // this.selectedCityID = '';
    // this.filteredCities = [];
  }
  onStateChange(event:any){
    this.selectedCityID = event.target.value;
    this.filteredCities = this.cityList.filter(city => city.stateID == this.selectedCityID);
    // this.selectedCityID = '';
  }

  async getAssets(){
    const res = await this.apiservice.commonGetCall(`http://localhost:4199/Admin/GetAssetManagement`);
    this.assetList = res.data;    
  }

      async openAssetPopUp(AssetPopUp: any, id: any = '') {
    if (id) {
      // Edit - create form with existing values
      const res = await this.apiservice.commonGetCall(`http://localhost:4199/Admin/GetAssetManagementByID?ID=${id}`);
      this.assetManagementForm = new FormGroup({
        ID: new FormControl(id),
        AssetName: new FormControl(res.data[0].assetName, [Validators.required]),
        Amount: new FormControl(res.data[0].amount, [Validators.required]),
        ExpiryDate: new FormControl(res.data[0].expiryDate.substring(0, 10), [Validators.required]),
        InvoiceURL: new FormControl(res.data[0].invoiceURL, [Validators.required]),
        VendorName: new FormControl(res.data[0].vendorName, [Validators.required])
      });
    } else {
      // Insert - create empty form
      this.assetManagementForm = new FormGroup({
        ID: new FormControl(''),
        AssetName: new FormControl('', [Validators.required]),
        Amount: new FormControl('', [Validators.required]),
        ExpiryDate: new FormControl('', [Validators.required]),
        InvoiceURL: new FormControl('', [Validators.required]),
        VendorName: new FormControl('', [Validators.required]),
        Image: new FormControl(null),
      });
    }
    setTimeout(() => {
      this.modalService.open(AssetPopUp, {
        centered: true,
        scrollable: true,
        size: 'xl',
        backdrop: 'static'
      });
    }, 500);
  }

  // async saveAsset(){
  //   if(this.assetManagementForm.valid){
  //   const res = await this.apiservice.commonPostCall(`http://localhost:4199/Admin/InsertAssetManagement`,this.assetManagementForm.value);
  //   this.getAssets();
  //   alert("data inserted successfully ")
  //   this.modalService.dismissAll();
  //   }
  //   else{
  //     alert("please fill all the details")
  //   }
  // }
    countryList = [
    { id: 1, name: 'United States', short: 'US' },
    { id: 2, name: 'India', short: 'IN' },
    { id: 3, name: 'Canada', short: 'CA' }
  ];

  stateList = [
    { id: 101, name: 'California', short: 'CA', countryID: 1 },
    { id: 102, name: 'New York', short: 'NY', countryID: 1 },
    { id: 201, name: 'Maharashtra', short: 'MH', countryID: 2 },
    { id: 202, name: 'Karnataka', short: 'KA', countryID: 2 },
    { id: 301, name: 'Ontario', short: 'ON', countryID: 3 },
    { id: 302, name: 'Quebec', short: 'QC', countryID: 3 }
  ];

  cityList = [
    { id: 1001, name: 'Los Angeles', stateID: 101 },
    { id: 1002, name: 'San Francisco', stateID: 101 },
    { id: 1003, name: 'New York City', stateID: 102 },
    { id: 1004, name: 'Buffalo', stateID: 102 },
    { id: 2001, name: 'Mumbai', stateID: 201 },
    { id: 2002, name: 'Pune', stateID: 201 },
    { id: 2003, name: 'Bangalore', stateID: 202 },
    { id: 2004, name: 'Mysore', stateID: 202 },
    { id: 3001, name: 'Toronto', stateID: 301 },
    { id: 3002, name: 'Ottawa', stateID: 301 },
    { id: 3003, name: 'Montreal', stateID: 302 }
  ];




    async saveAsset() {
    if (this.assetManagementForm.valid) {
      this.modalService.dismissAll();
      const formValue = this.assetManagementForm.value;
      
      try {
        if (formValue.ID) {
          // Update existing asset
          const res = await this.apiservice.commonPostCall('http://localhost:4199/Admin/UpdateAssetManagement', formValue);
          alert("Asset updated successfully.");
        } else {
          // Insert new asset
          const res = await this.apiservice.commonPostCall('http://localhost:4199/Admin/InsertAssetManagement', formValue);
          alert("Asset added successfully.");
        }
        this.getAssets();
      } catch (error) {
        console.error('Error saving asset:', error);
      } 
    } else {
      alert("Please fill all the required fields.");
    }
  }

  async openAssetViewPopUp(id:number,AssetViewPopUp:any){
    const res = await this.apiservice.commonGetCall(`http://localhost:4199/Admin/GetAssetManagementByID?ID=${id}`);
    this.assetData = res.data[0];

    this.modalService.open(AssetViewPopUp, { centered: true, scrollable: true, size: 'xl', backdrop: 'static' });
  }

  async DeleteAsset(id:any){
    await this.apiservice.commonGetCall(`http://localhost:4199/Admin/DeleteAssetManagement?ID=${id}`);
    this.getAssets();
    alert("Asset Deleted successfully")
  }

form(){
  this.router.navigate(['/form'])
}

navigateToEditForm(id: any) {
  this.router.navigate(['/form', id]); // Navigate to '/form/:id'
}
digievent(){
  this.router.navigate(['digievent'])
}
}
