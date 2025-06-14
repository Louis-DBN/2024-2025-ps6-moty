import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RaceStatistics } from 'src/models/race-statistics.model';
import { serverUrl, httpOptionsBase } from '../configs/server.config';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RaceStatisticsService {
  private stats: RaceStatistics[] = [];
  public stats$: BehaviorSubject<RaceStatistics[]> = new BehaviorSubject(this.stats);

  private statsUrl = serverUrl + '/stats';

  constructor(private http: HttpClient) {}

  retrieveStats() {
    this.http.get<RaceStatistics[]>(this.statsUrl).subscribe({
      next: (statistics) => {
        this.stats = statistics;
        this.stats$.next(this.stats);
      },
    });
  }

  getStatisticsById(id: string): Observable<RaceStatistics> {
    return this.http.get<RaceStatistics>(`${this.statsUrl}/${id}`);
  }

  getStatisticsByPlayerId(playerId: string): Observable<RaceStatistics[]> {
    return this.http.get<RaceStatistics[]>(`${this.statsUrl}/player/${playerId}`);
  }


  createStatistics(statistics: Omit<RaceStatistics, 'id'>): Observable<RaceStatistics> {
  return this.http.post<RaceStatistics>(this.statsUrl, statistics, httpOptionsBase).pipe(
    tap(newDictation => {
      this.stats.push(newDictation);
      this.stats$.next(this.stats);
    })
  );
}

  // updateStatistics(id: string, updatedDictation: RaceStatistics) {
  //   this.http.put<RaceStatistics>(`${this.statsUrl}/${id}`, updatedDictation, httpOptionsBase).subscribe({
  //     next: (updatedDictation) => {
  //       const index = this.stats.findIndex(s => s.id === id);
  //       if (index > -1) {
  //         this.stats[index] = updatedDictation;
  //         this.stats$.next(this.stats);
  //       }
  //     },
  //   });
  // }

  deleteStatistics(id: string) {
    this.http.delete<void>(`${this.statsUrl}/${id}`, httpOptionsBase).subscribe({
      next: () => {
        this.stats = this.stats.filter(s => s.id !== id);
        this.stats$.next(this.stats);
      },
    });
  }
}
