import { Component } from '@angular/core';

@Component({
  selector: 'app-stats-tabs',
  templateUrl: './stats-tabs.component.html',
  styleUrls: ['./stats-tabs.component.scss']
})
export class StatsTabsComponent {
  selectedTab: 'avec' | 'sans' = 'avec';

  selectTab(tab: 'avec' | 'sans') {
    this.selectedTab = tab;
  }
}
