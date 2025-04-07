import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-setting-container',
  standalone: true,
  imports: [],
  templateUrl: './setting-container.component.html',
  styleUrl: './setting-container.component.scss'
})
export class SettingContainerComponent {
  @Input()
  title: string = "Paramètre sans titre"
}
