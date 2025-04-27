import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-dictation-display',
  standalone: true,
  imports: [],
  templateUrl: './dictation-display.component.html',
  styleUrl: './dictation-display.component.scss'
})
export class DictationDisplayComponent implements OnInit {
  @Input()
  content:string = "No content set"


  @ViewChild('dictation', { static: true }) dictationDiv!: ElementRef<HTMLDivElement>;

  highlightContent(text:string) {
    console.log("test")
    let color:string;
    let characters:Array<string> = [];
    for (let i = 0; i < text.length; i++) {
      if (text.charAt(i) == this.content.charAt(i)) {
        color = "green";
      } else {
        color = "red";
        
      }
      characters.push("<span style='color:"+color+";'>"+this.content.charAt(i)+"</span>");
    }

    //console.log(characters.join(""));

    this.dictationDiv.nativeElement.innerHTML = characters.join("") + this.content.substring(text.length, this.content.length);;
  }


  ngOnInit(): void {
    //test
    //this.highlightContent("C'était un drugon different de autres")
  }
}
