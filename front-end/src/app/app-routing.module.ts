import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { OldMainMenuComponent } from './old-main-menu/old-main-menu.component';
import { RaceComponent } from './race/race.component';
import { RaceSettingsFormComponent } from './race_settings/race-settings-form/race-settings-form.component';

import { MainMenuComponent } from './main-menu/main-menu.component';
import { StatsPersonaComponent } from './stats-persona/stats-persona.component';
import { StatsDicteeDetailComponent } from './stats/stats-dictee-detail/stats-dictee-detail.component';
import {RaceManagementComponent} from "./race-management/race-management.component";

const routes: Routes = [
  { path: '', component: MainMenuComponent },
  { path: 'race-settings', component: RaceSettingsFormComponent },
  { path: 'race/:id', component: RaceComponent },
  { path: 'race-management', component: RaceManagementComponent },
  { path: 'stats', component: MainMenuComponent },
  { path: 'stats/:id', component: StatsPersonaComponent },
  { path: 'stats/:id/race-stats/:statsId', component: StatsDicteeDetailComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
