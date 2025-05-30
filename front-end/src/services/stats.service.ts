import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private apiUrl = 'http://localhost:9428/api/statistiques';

  constructor(private http: HttpClient) {}

  createStat(stat: any): Observable<any> {
    return this.http.post(this.apiUrl, stat);
  }
}
