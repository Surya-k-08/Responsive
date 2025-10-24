import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { ApiService } from '../api.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-form',
  imports: [CommonModule,FormsModule,ReactiveFormsModule,NgxDropzoneModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {

  assetManagementForm: any;

  constructor(public apiService: ApiService,public route: ActivatedRoute) {}

  

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadAssetData(id);
    }
      this.assetManagementForm = new FormGroup({
      ID: new FormControl(''),
      AssetName: new FormControl('', Validators.required),
      Amount: new FormControl('', Validators.required),
      ExpiryDate: new FormControl('', Validators.required),
      VendorName: new FormControl('', Validators.required),
      InvoiceURL: new FormControl('', Validators.required)
    });
  }

  async loadAssetData(id: any) {
    const res = await this.apiService.commonGetCall(`http://localhost:4199/Admin/GetAssetManagementByID?ID=${id}`);
    this.assetManagementForm = new FormGroup({
    ID: new FormControl(id),
    AssetName: new FormControl(res.data[0].assetName, [Validators.required]),
    Amount: new FormControl(res.data[0].amount, [Validators.required]),
    ExpiryDate: new FormControl(res.data[0].expiryDate.substring(0, 10), [Validators.required]),
    VendorName: new FormControl(res.data[0].vendorName, [Validators.required]),
    InvoiceURL: new FormControl(res.data[0].invoiceURL, [Validators.required])
  });

}

async saveAsset() {
  if (this.assetManagementForm.invalid) {
    alert("Please fill all the required fields.");
    return;
  }
  try {
    if (this.assetManagementForm.value.ID) {
      // Update logic
      await this.apiService.commonPostCall('http://localhost:4199/Admin/UpdateAssetManagement',this.assetManagementForm.value);
      alert('Asset updated successfully.');
    } else {
      // Insert logic
      await this.apiService.commonPostCall('http://localhost:4199/Admin/InsertAssetManagement',this.assetManagementForm.value);
      alert('Asset added successfully.');
    }

    // Optionally: navigate or refresh list here

  } catch (error) {
    console.error('Error saving asset:', error);
    alert('Error saving asset. Please try again.');
  }
}


  





}
