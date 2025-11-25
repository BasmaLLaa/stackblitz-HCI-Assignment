import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  username: string;
  password: string;
}
@Injectable({
  providedIn: 'root',
})
export class UserService {
  private usersSubject = new BehaviorSubject<User[]>([]);

  users$ = this.usersSubject.asObservable();

  private get users(): User[] {
    return this.usersSubject.getValue();
  }

  addUser(user: User): boolean {
    const username = (user.username || '').trim();
    if (!username) return false;
    if (this.userExists(username)) return false;

    this.usersSubject.next([...this.users, { username, password: user.password }]);
    return true;
  }

  getUsersSnapshot(): User[] {
    return [...this.users];
  }

  deleteUser(username: string) {
    this.usersSubject.next(this.users.filter((user) => user.username !== username));
  }

  userExists(username: string): boolean {
    const name = (username || '').trim().toLowerCase();
    return this.users.some((user) => user.username.trim().toLowerCase() === name);
  }
}
