import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {

  user : any;
  loading = true;
  constructor(
    private route: ActivatedRoute,
    private userservice: UserService
  ) { }

  ngOnInit(): void {
   const id = Number(this.route.snapshot.paramMap.get('id'));
    this.userservice.getUserById(id).subscribe(user => {
      this.user = {
        ...user,
        status: Math.random() > 0.5 ? 'active' : 'inactive',
        role: 'admin'
      };
      this.loading = false;
    });
  }
}


