import { Component } from '@angular/core';
import { UserService } from './user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private userService: UserService) {}

  signUp() {
    const uname = (this.username || '').trim();
    const pwd = this.password || '';

    this.errorMessage = '';
    this.successMessage = '';

    if (!uname || !pwd) {
      this.errorMessage = 'Please provide both username and password.';
      return;
    }

    if (this.userService.userExists(uname)) {
      this.errorMessage = 'Username already exists!';
      return;
    }

    const added = this.userService.addUser({ username: uname, password: pwd });
    if (added) {
      this.successMessage = 'User registered successfully.';
      this.username = '';
      this.password = '';
    } else {
      this.errorMessage = 'Could not register user.';
    }
  }

  passwordStrength(): 'empty' | 'fair' | 'good' | 'excellent' | 'perfect' {
    const pwd = this.password || '';
    if (!pwd) return 'empty';
    const length = pwd.length;
    
    // If password is 15 or more characters, it's perfect
    if (length >= 15) return 'perfect';
    
    const variety = [/[a-z]/, /[A-Z]/, /\d/, /[^\w\s]/].reduce((c, rx) => (rx.test(pwd) ? c + 1 : c), 0);
    const score = length + variety;
    if (score < 5) return 'fair';
    if (score < 9) return 'good';
    return 'excellent';
  }

  getStrengthLabel(): string {
    const strength = this.passwordStrength();
    const labels: { [key: string]: string } = {
      'empty': '',
      'fair': 'Fair',
      'good': 'Good',
      'excellent': 'Excellent',
      'perfect': 'Perfect'
    };
    return labels[strength] || '';
  }
}
