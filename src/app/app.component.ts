import { Component } from '@angular/core';
import { UserService } from './user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // preserve legacy tests expecting a `title` property
  title = 'notes';
  constructor(public userService: UserService) {}
}
