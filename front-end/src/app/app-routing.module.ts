import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { OldMainMenuComponent } from './old-main-menu/old-main-menu.component';
import { RaceComponent } from './race/race.component';
import { RaceSettingsFormComponent } from './race_settings/race-settings-form/race-settings-form.component';

import { MainMenuComponent } from './main-menu/main-menu.component';
import { StatsPersonaComponent } from './stats-persona/stats-persona.component';
import { StatsDicteeDetailComponent } from './stats/stats-dictee-detail/stats-dictee-detail.component';

const routes: Routes = [
  { path: '', component: MainMenuComponent },
  { path: 'race-settings', component: RaceSettingsFormComponent },
  { path: 'race/:id', component: RaceComponent },
  { path: 'stats', component: MainMenuComponent },
  { path: 'stats/persona/:id', component: StatsPersonaComponent },
  { path: 'stats/persona/:id/test/:testId', component: StatsDicteeDetailComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
