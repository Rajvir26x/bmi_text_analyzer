import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bmi-calculator',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './bmi-calculator.html',
  styleUrls: ['./bmi-calculator.css']
})
export class BmiCalculatorComponent {

  weight: any = '';
  feet: any = '';
  inches: any = '';
  bmi: number = 0;

  calculateBMI() {
    const w = Number(this.weight);
    const f = Number(this.feet);
    const i = Number(this.inches);

    if (w && f) {
      const totalInches = (f * 12) + i;
      this.bmi = (w / (totalInches * totalInches)) * 703;
    }
  }
}