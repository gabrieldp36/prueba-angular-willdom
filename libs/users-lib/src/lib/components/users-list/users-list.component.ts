import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { User } from '../../interfaces/user.interfaces';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-users-list',
  imports: [CommonModule],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css',
})
export class UsersListComponent implements OnInit, OnDestroy {

  public users: User[] = [];
  private usersSubs!: Subscription;

  public constructor(private userService: UserService) {};

  public ngOnInit(): void {
    this.init();
  };

  public ngOnDestroy(): void {
    this.usersSubs?.unsubscribe();
  };

  public init(): void {
    this.usersSubs = this.userService.getUsers()
    .subscribe({
      next: (users) => {
        this.users = users;
      },
      error: (err) => {
        console.error(err);
      },
    });
  };

}
