import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {RaceComponent} from "./race/race.component";
import { RaceSettingsFormComponent } from './race_settings/race-settings-form/race-settings-form.component';
import { MainMenuComponent } from './main-menu/main-menu.component';
import { StatistiquesComponent } from './statistiques/statistiques.component';
import { StatsDicteeDetailComponent } from './stats/stats-dictee-detail/stats-dictee-detail.component';


const routes: Routes = [
  {path: 'race-settings', component: RaceSettingsFormComponent},
  {path: '', component: MainMenuComponent},
  { path: 'race', component: RaceComponent },
  { path: 'statistiques', component: StatistiquesComponent },
  { path: 'statistiques/dictee/:id', component: StatsDicteeDetailComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
