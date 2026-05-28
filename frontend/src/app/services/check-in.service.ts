import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CheckInResponse {
  success: boolean;
  message: string;
  member?: {
    id: number;
    name: string;
  };
  log?: {
    id: number;
    member_id: number | null;
    timestamp: string;
    result: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class CheckInService {
  private readonly apiUrl = 'http://localhost:3000/api/check-in';

  constructor(private http: HttpClient) {}

  checkIn(accessCode: string): Observable<CheckInResponse> {
    return this.http.post<CheckInResponse>(this.apiUrl, {
      access_code: accessCode
    });
  }
}