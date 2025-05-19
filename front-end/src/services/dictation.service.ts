import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Dictation } from 'src/models/dictation.model';
import { serverUrl, httpOptionsBase } from '../configs/server.config';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class DictationService {
  private dictationUrl = serverUrl + '/dictations';

  constructor(private http: HttpClient) {}

  getAllDictations() {
    this.http.get<Dictation[]>(this.dictationUrl).subscribe({
      next: (dictations) => {
      },
    });
  }

  getDictationById(id: string): Observable<Dictation> {
    return this.http.get<Dictation>(`${this.dictationUrl}/${id}`);
  }


  createDictation(Dictation: Omit<Dictation, 'id'>) {
    this.http.post<Dictation>(this.dictationUrl, Dictation, httpOptionsBase).subscribe({
      next: (newDictation) => {
      },
    });
  }

  updateDictation(id: string, Dictation: Dictation) {
    this.http.put<Dictation>(`${this.dictationUrl}/${id}`, Dictation, httpOptionsBase).subscribe({
      next: (updatedDictation) => {
      },
    });
  }

  deleteDictation(id: string) {
    this.http.delete<void>(`${this.dictationUrl}/${id}`, httpOptionsBase).subscribe({
      next: () => {
      },
    });
  }
}