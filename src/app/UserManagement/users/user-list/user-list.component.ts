import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {

  users: any[] = [];
  filteredUsers: any[] = [];

  searchText = '';
  status = 'all';
  loading = true;
  role = 'all';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users.map(u => ({
          ...u,
          status: Math.random() > 0.5 ? 'active' : 'inactive'
        }));
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onRoleChange(value: string) {
  this.role = value;
  this.applyFilters();
}
  onSearch(value: string) {
    this.searchText = value;
    this.applyFilters();
  }

  onStatusChange(value: string) {
    this.status = value;
    this.applyFilters();
  }

  private applyFilters() {
  this.filteredUsers = this.users.filter(user => {

    const matchSearch =
      user.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      user.username.toLowerCase().includes(this.searchText.toLowerCase());

    const matchStatus =
      this.status === 'all' || user.status === this.status;

    const matchRole =
      this.role === 'all' || user.role === this.role;

    return matchSearch && matchStatus && matchRole;
  });
}

}


