import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserListComponent } from '../user-list/user-list.component';
import { UserCardComponent } from '../user-card/user-card.component';
import { UserDetailsComponent } from '../user-details/user-details.component';
import { MaterialModule } from '../material/material.module';
import { UsersHeaderComponent } from '../users-header/users-header.component';
import { UserSummaryComponent } from '../user-summary/user-summary.component';
import { UserFilterComponent } from '../user-filter/user-filter.component';
import { UserCreateComponent } from '../user-create/user-create.component';


@NgModule({
  declarations: [
        UserListComponent,
        UserCardComponent,
        UserDetailsComponent,
        UsersHeaderComponent,
        UserSummaryComponent,
        UserFilterComponent,
        UserCreateComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    UserRoutingModule,
    MaterialModule
  ]
})
export class UserModule { }
