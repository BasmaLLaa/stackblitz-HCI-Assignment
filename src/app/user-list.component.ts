import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { UserService, User } from './user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
})
export class UserListComponent implements OnInit, OnDestroy {
  users: User[] = [];
  private destroy$ = new Subject<void>();

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.users$.pipe(takeUntil(this.destroy$)).subscribe((u) => {
      this.users = u;
    });
  }

  deleteUser(username: string) {
    this.userService.deleteUser(username);
  }

  confirmDelete(username: string) {
    if (!username) return;
    const ok = confirm(`Delete user \"${username}\"?`);
    if (ok) this.deleteUser(username);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
