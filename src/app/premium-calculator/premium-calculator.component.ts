import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-premium-calculator',
  standalone: true,
  imports: [],
  templateUrl: './premium-calculator.component.html',
  styleUrl: './premium-calculator.component.css'
})
export class PremiumCalculatorComponent {
occupations: string[] = ['Cleaner', 'Doctor', 'Author', 'Farmer', 'Mechanic', 'Florist', 'Other'];
}
