import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-summary',
  templateUrl: './user-summary.component.html',
  styleUrls: ['./user-summary.component.scss']
})
export class UserSummaryComponent implements OnInit {

  @Input() adminCount = 0;
  @Input() staffCount = 0;
  @Input() studentCount = 0;

  constructor() { }

  ngOnInit(): void {
  }

}
