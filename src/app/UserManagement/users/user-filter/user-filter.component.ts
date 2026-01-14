import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-user-filter',
  templateUrl: './user-filter.component.html',
  styleUrls: ['./user-filter.component.scss']
})
export class UserFilterComponent implements OnInit {

   @Output() roleChange = new EventEmitter<string>();
  @Output() statusChange = new EventEmitter<string>();

  selectedRole = 'all';
  selectedStatus = 'all';

  roles = [
    { label: 'All Users', value: 'all' },
    { label: 'Hostel Admins', value: 'admin' },
    { label: 'Hostel Staff', value: 'staff' },
    { label: 'Students', value: 'student' }
  ];

  statuses = ['all', 'active', 'inactive', 'left'];

  
  constructor() { }

  ngOnInit(): void {
  }
  onRoleChange(value: string) {
    this.selectedRole = value;
    this.roleChange.emit(value);
  }

  onStatusSelect(status: string) {
    this.selectedStatus = status;
    this.statusChange.emit(status);
  }

}
