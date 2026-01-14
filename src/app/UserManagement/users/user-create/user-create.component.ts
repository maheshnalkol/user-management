import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-create',
  templateUrl: './user-create.component.html',
  styleUrls: ['./user-create.component.scss']
})
export class UserCreateComponent {

  personalForm: FormGroup;
  kycForm: FormGroup;
  vehicleForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.personalForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      gender: ['male', Validators.required],
      dob: ['', Validators.required]
    });

    this.kycForm = this.fb.group({
      aadhaar: ['', Validators.required],
      pan: ['', Validators.required]
    });

    this.vehicleForm = this.fb.group({
      vehicleType: [''],
      vehicleNumber: ['']
    });
  }

  submit() {
    const payload = {
      ...this.personalForm.value,
      ...this.kycForm.value,
      ...this.vehicleForm.value
    };
    console.log('Create user payload:', payload);
  }
}
