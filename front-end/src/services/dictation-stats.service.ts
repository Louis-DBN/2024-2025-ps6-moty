import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DictationStatsDetail } from '../models/dictation-stats-detail.model';
import { dictationStatsDetailMock } from '../mock/dictation-stats-detail.mock';

@Injectable({
  providedIn: 'root'
})
export class DictationStatsService {
  constructor(private http: HttpClient) {}

  getDictationStatsDetail(dictationId: number): DictationStatsDetail {
    return dictationStatsDetailMock;
  }

  saveDictationStats(stat: any): Observable<any> {
    const apiUrl = 'http://localhost:9428/api/statistiques';
    return this.http.post<any>(apiUrl, stat);
  }
}
