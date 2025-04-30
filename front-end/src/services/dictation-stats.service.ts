import { Injectable } from '@angular/core';
import { DictationStatsDetail } from '../models/dictation-stats-detail.model';
import { dictationStatsDetailMock } from '../mock/dictation-stats-detail.mock';

@Injectable({
  providedIn: 'root'
})
export class DictationStatsService {
  constructor() {}

  getDictationStatsDetail(dictationId: number): DictationStatsDetail {
    // Pour l'instant, on renvoie toujours le même mock
    return dictationStatsDetailMock;
  }
}
