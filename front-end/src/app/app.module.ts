import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { StatistiquesComponent } from './statistiques/statistiques.component';
import { StatsHeaderComponent } from './stats/stats-header/stats-header.component';
import { StatsSummaryComponent } from './stats/stats-summary/stats-summary.component';

import { StatsTableComponent } from './stats/stats-table/stats-table.component';
import { StatsTabsComponent } from './stats/stats-tabs/stats-tabs.component';
import { StatsKeywordsComponent } from './stats/stats-keywords/stats-keywords.component';
import { StatsDicteeDetailComponent } from './stats/stats-dictee-detail/stats-dictee-detail.component';

// import { provideCharts, withDefaultRegisterables } from 'ng2-charts';

@NgModule({
  declarations: [
    AppComponent,
    StatistiquesComponent,
    StatsHeaderComponent,
    StatsSummaryComponent,
   
    StatsTableComponent,
    StatsTabsComponent,
    StatsKeywordsComponent,
    StatsDicteeDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule
  ],
  // providers: [
  //   provideCharts(withDefaultRegisterables())
  // ],
  bootstrap: [AppComponent]
})
export class AppModule { }
