import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common'
import { PremiumCalculatorComponent } from './premium-calculator/premium-calculator.component';
;
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ PremiumCalculatorComponent,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'cg_app';
}
