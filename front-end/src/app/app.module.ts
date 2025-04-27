import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

<<<<<<< Updated upstream
import { MotyHeaderComponent } from './header/moty-header/moty-header.component';

import { StatistiquesComponent } from './statistiques/statistiques.component';
=======
import { MainMenuComponent } from './main-menu/main-menu.component';
import { RaceComponent } from './race/race.component';
import { RaceSettingsFormComponent } from './race_settings/race-settings-form/race-settings-form.component';

import { StatsPageComponent } from './stats-page/stats-page.component';
import { StatsPersonaComponent } from './stats-persona/stats-persona.component';
import { StatsDicteeDetailComponent } from './stats/stats-dictee-detail/stats-dictee-detail.component';

>>>>>>> Stashed changes
import { StatsHeaderComponent } from './stats/stats-header/stats-header.component';
import { StatsSummaryComponent } from './stats/stats-summary/stats-summary.component';
import { StatsTableComponent } from './stats/stats-table/stats-table.component';
import { StatsTabsComponent } from './stats/stats-tabs/stats-tabs.component';
import { StatsKeywordsComponent } from './stats/stats-keywords/stats-keywords.component';

<<<<<<< Updated upstream
=======
import { provideCharts, withDefaultRegisterables } from 'ng2-charts'; // ✅ Correct pour les nouveaux ng2-charts

>>>>>>> Stashed changes
@NgModule({
  declarations: [
    AppComponent,
    StatsPageComponent,
    StatsPersonaComponent,
    StatsDicteeDetailComponent,
    StatsHeaderComponent,
    StatsSummaryComponent,
    StatsTableComponent,
    StatsTabsComponent,
    StatsKeywordsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
<<<<<<< Updated upstream
    MotyHeaderComponent
=======
    MainMenuComponent,
    RaceComponent,
    RaceSettingsFormComponent
  ],
  providers: [
    provideCharts(withDefaultRegisterables()) // ✅ Pour activer les graphiques ng2-charts
>>>>>>> Stashed changes
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
