import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { User, UserAPIResponse } from '../interfaces/user.interfaces';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl: string = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {};

  public getUsers(): Observable<User[]> {
    return this.http.get<UserAPIResponse[]>(this.apiUrl)
    .pipe(
      map( (userApiResp) => {
        return userApiResp.map( user => ({
            name: user.name,
            userName: user.username,
            email: user.email,
            companyName: user.company.name,
          }),
        );
      }),
    );
  };
}
