import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { TextAnalyzerComponent } from './text-analyzer/text-analyzer';
import { BmiCalculatorComponent } from './bmi-calculator/bmi-calculator';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, TextAnalyzerComponent, BmiCalculatorComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}