import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RaceSettingsFormComponent } from './race_settings/race-settings-form/race-settings-form.component';
import { MainMenuComponent } from './main-menu/main-menu.component';

const routes: Routes = [
  {path: 'race-settings', component: RaceSettingsFormComponent},
  {path: '', component: MainMenuComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }