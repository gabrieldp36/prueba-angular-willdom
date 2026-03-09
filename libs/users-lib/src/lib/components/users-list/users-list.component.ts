import { Component, inject, OnDestroy, OnInit, signal, viewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { delay, Subscription } from 'rxjs';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { UserService } from '../../services/user.service';
import { AlertComponent } from '../alert/alert.component';
import { UsersListSkeletonComponent } from '../users-list-skeleton/users-list-skeleton.component';
import { SearchInputComponent } from '../search-input/search-input.component';
import { User } from '../../interfaces/user.interfaces';

@Component({
  selector: 'lib-users-list',
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    UsersListSkeletonComponent,
    AlertComponent,
    SearchInputComponent,
  ],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css',
})
export class UsersListComponent implements OnInit, OnDestroy {

  // ViewRef.
  public paginator = viewChild(MatPaginator);
  public sort = viewChild(MatSort);

  // Dependency Injection.
  private matPaginatorIntl = inject(MatPaginatorIntl);
  private userService = inject(UserService);

  // Properties.
  private usersSubs!: Subscription;
  public dataReady = signal<boolean>(false);
  public errorHttp = signal<boolean>(false);

  // Material Table.
  public dataSource: MatTableDataSource<User> = new MatTableDataSource<User>([]);
  public displayedColumns: string[] = ['name','userName', 'email', 'companyName'];

  // Signals.
  public users = signal<User[]>([]);

  // Effects.
  public effect = effect( ()=> {
    if(this.sort() && this.paginator()) {
      // Config MatSort.
      this.dataSource.sort = this.sort()!;
      // Config MatPaginator.
      this.dataSource.paginator = this.paginator()!;
      this.matPaginatorIntl.itemsPerPageLabel = 'Users per page';
    };
  });

  // Hooks.
  public ngOnInit(): void {
    this.init();
  };

  public ngOnDestroy(): void {
    this.usersSubs?.unsubscribe();
  };

  // Methods.
  public init(): void {
    this.usersSubs = this.userService.getUsers()
    .pipe(delay(800))
    .subscribe({
      next: (users) => {
        this.users.set(users);
        this.dataSource.data = this.users();
        this.dataReady.set(true);
      },
      error: (err) => {
        console.error(err);
        this.errorHttp.set(true);
      },
    });
  };

  public filterMatTable(value: string) {
    const dataFiltered = this.users().filter(
      user => user.name.toLowerCase().includes(value.trim().toLowerCase())
    );
    this.dataSource.data = dataFiltered;
  };
}
