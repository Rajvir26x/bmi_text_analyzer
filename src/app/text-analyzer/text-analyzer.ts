import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-analyzer',
  standalone: true,
  imports: [FormsModule],   
   
  templateUrl: './text-analyzer.html',
  styleUrls: ['./text-analyzer.css']
})
export class TextAnalyzerComponent {
  text: string = '';
  vowels: number = 0;
  consonants: number = 0;

  analyzeText() {
    let v = 'aeiouAEIOU';
    this.vowels = 0;
    this.consonants = 0;

    for (let char of this.text) {
      if (/[a-zA-Z]/.test(char)) {
        if (v.includes(char)) {
          this.vowels++;
        } else {
          this.consonants++;
        }
      }
    }
  }
}