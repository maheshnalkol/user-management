import { Component, EventEmitter, Output } from '@angular/core';
import { MatTabChangeEvent } from '@angular/material/tabs';

@Component({
  selector: 'app-users-header',
  templateUrl: './users-header.component.html',
  styleUrls: ['./users-header.component.scss']
})
export class UsersHeaderComponent {

  @Output() search = new EventEmitter<string>();
  @Output() statusChange = new EventEmitter<string>();

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.search.emit(value);
  }

  onTabChange(event: MatTabChangeEvent) {
    const map = ['all', 'active', 'inactive'];
    this.statusChange.emit(map[event.index]);
  }
}
