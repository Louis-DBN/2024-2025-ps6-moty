import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Dictation } from 'src/models/dictation.model';
import { serverUrl, httpOptionsBase } from '../configs/server.config';
import { BehaviorSubject, Observable, tap } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class DictationService {
  private dictations: Dictation[] = [];
  public dictations$: BehaviorSubject<Dictation[]> = new BehaviorSubject(this.dictations);

  private dictationUrl = serverUrl + '/dictations';

  constructor(private http: HttpClient) {}

  retrieveDictations() {
    this.http.get<Dictation[]>(this.dictationUrl).subscribe({
      next: (dictations) => {
        this.dictations = dictations;
        this.dictations$.next(this.dictations);
      },
    });
  }

  getDictationById(id: string): Observable<Dictation> {
    return this.http.get<Dictation>(`${this.dictationUrl}/${id}`);
  }


  createDictation(dictation: Omit<Dictation, 'id'>): Observable<Dictation> {
  return this.http.post<Dictation>(this.dictationUrl, dictation, httpOptionsBase).pipe(
    tap(newDictation => {
      this.dictations.push(newDictation);
      this.dictations$.next(this.dictations);
    })
  );
}

  updateDictation(id: string, updatedDictation: Dictation) {
    this.http.put<Dictation>(`${this.dictationUrl}/${id}`, updatedDictation, httpOptionsBase).subscribe({
      next: (updatedDictation) => {
        const index = this.dictations.findIndex(d => d.id === id);
        if (index > -1) {
          this.dictations[index] = updatedDictation;
          this.dictations$.next(this.dictations);
        }
      },
    });
  }

  deleteDictation(id: string) {
    this.http.delete<void>(`${this.dictationUrl}/${id}`, httpOptionsBase).subscribe({
      next: () => {
        this.dictations = this.dictations.filter(d => d.id !== id);
        this.dictations$.next(this.dictations);
      },
    });
  }
}