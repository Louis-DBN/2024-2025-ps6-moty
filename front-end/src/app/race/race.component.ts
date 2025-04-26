import {Component, Input, ViewChild} from '@angular/core';
import { CarComponent} from "./concurrent/car/car.component";
import { RoadComponent } from "./concurrent/road/road.component";
import { ConcurrentComponent } from "./concurrent/concurrent.component";
import {DictationComponent} from "./dictation/dictation.component";
import {DictationModel} from "../../models/dictation.model";
import { MotyHeaderComponent } from '../header/moty-header/moty-header.component';

@Component({
  selector: 'app-race',
  standalone: true,
  imports: [CarComponent, RoadComponent, ConcurrentComponent, DictationComponent, MotyHeaderComponent],
  templateUrl: './race.component.html',
  styleUrl: './race.component.scss'
})
export class RaceComponent {
  @Input() dict: DictationModel;

  @ViewChild("player") concurrentPlayer!: ConcurrentComponent;

  constructor() {
    this.dict  = new DictationModel("C'était un dragon différent des autres : il détestait le feu. Mais il était incapable\n" +
      "s'empêcher d'en cracher, et partout où il allait, il dévastait tout, bien malgré lui. Désespéré, il\n" +
      "alla se cacher en haut d'un massif montagneux où la sécheresse avait déjà détruit tout ce\n" +
      "qu'il était possible de détruire. Et il pleura. Il pleura tant que ses larmes formèrent un\n" +
      "ruisseau, puis un fleuve, et finirent par irriguer les terres. Au bout de quelques années, le\n" +
      "massif, autrefois désert, devint la région la plus verte et prospère du pays, grâce aux larmes\n" +
      "du dragon")
  }

  ngOnInit(): void {
  }

  advancePlayerCar(advancementPercentage: number): void {
    this.concurrentPlayer.advanceCar(advancementPercentage);
  }
}
