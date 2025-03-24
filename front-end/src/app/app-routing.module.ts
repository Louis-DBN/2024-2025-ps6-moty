import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {RaceComponent} from "./race/race.component";

const routes: Routes = [
  { path: 'race', component: RaceComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
