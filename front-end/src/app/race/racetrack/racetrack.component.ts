import { Component, ViewChild } from '@angular/core';
import { CarComponent } from '../concurrent/car/car.component';
import { FinishLineComponent } from '../concurrent/finish-line/finish-line.component';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-racetrack',
  standalone: true,
  imports: [FinishLineComponent, CarComponent, NgIf, CommonModule],
  templateUrl: './racetrack.component.html',
  styleUrl: './racetrack.component.scss'
})
export class RacetrackComponent {
  @ViewChild("player") private player!: CarComponent;
  @ViewChild("opponent1") private opponent1!: CarComponent;
  @ViewChild("opponent2") private opponent2!: CarComponent;

  opponentsEnabled:boolean = true;


  changePlayerColor(color:string) {
    this.player.setColor(color);
    console.log(this.player.color);
  }

  advancePlayerCar(advancementPercentage: number): void {
    // console.log("Player advancement : "+advancementPercentage+"%");
    this.player.advanceCar(advancementPercentage);
  }

  advanceOpponent1Car(advancementPercentage: number): void {
    // console.log("Opponent1 advancement : "+advancementPercentage+"%");
    this.opponent1.advanceCar(advancementPercentage);
  }

  advanceOpponent2Car(advancementPercentage: number): void {
    // console.log("Opponent2 advancement : "+advancementPercentage+"%");
    this.opponent2.advanceCar(advancementPercentage);
  }

  getPlayerColor():string {
    return this.player.color;
  }

  getOpponent1Color():string {
    return this.opponent1.color;
  }

  getOpponent2Color():string {
    return this.opponent2.color;
  }

  enableOpponents(value:boolean) {
    this.opponentsEnabled = value;
  }
}
