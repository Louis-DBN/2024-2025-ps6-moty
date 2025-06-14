import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';


import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { MotyHeaderComponent } from './header/moty-header/moty-header.component';

import { OldMainMenuComponent } from './old-main-menu/old-main-menu.component';
import { BackButtonComponent } from './back-button/back-button.component';

import { RaceSettingsFormComponent } from './race_settings/race-settings-form/race-settings-form.component';

import { MainMenuComponent } from './main-menu/main-menu.component';
import { PlayerManagerComponent } from './main-menu/player-manager/player-manager.component';
import { StatsPersonaComponent } from './stats-persona/stats-persona.component';
import { StatsDicteeDetailComponent } from './stats/stats-dictee-detail/stats-dictee-detail.component';

import { StatsHeaderComponent } from './stats/stats-header/stats-header.component';
import { StatsSummaryComponent } from './stats/stats-summary/stats-summary.component';
import { StatsTableComponent } from './stats/stats-table/stats-table.component';
import { StatsTabsComponent } from './stats/stats-tabs/stats-tabs.component';
import { StatsKeywordsComponent } from './stats/stats-keywords/stats-keywords.component';

import { provideCharts, withDefaultRegisterables } from 'ng2-charts'; //  Correct pour les nouveaux ng2-charts
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent,
    MainMenuComponent,
    PlayerManagerComponent,
    StatsPersonaComponent,
    StatsDicteeDetailComponent,
    StatsHeaderComponent,
    StatsSummaryComponent,
    StatsTableComponent,
    StatsTabsComponent,
    StatsKeywordsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    MotyHeaderComponent,
    BackButtonComponent,
    OldMainMenuComponent,
    RaceSettingsFormComponent,
  ],
  providers: [
    provideCharts(withDefaultRegisterables()) // Pour activer les graphiques ng2-charts
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
