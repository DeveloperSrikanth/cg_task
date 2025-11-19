import { Component } from '@angular/core';

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-premium-service',
  standalone: true,
  imports: [],
  templateUrl: './premium-service.component.html',
  styleUrl: './premium-service.component.css'
})
@Injectable({
  providedIn: 'root'
})

export class PremiumServiceComponent {
  private apiUrl = 'https://localhost:5001/api/premium'; // Replace with your actual API URL

  constructor(private http: HttpClient) { }

  /**
   * Calls the C# API to calculate the monthly premium.
   * @param request The data required for premium calculation.
   * @returns An Observable of the calculated monthly premium amount.
   */
  calculatePremium(request: PremiumRequest): Observable<number> {
    return this.http.post<number>(`${this.apiUrl}/calculate`, request);
  }

  // NOTE: In a real app, you'd also fetch the occupation list from the API here.
  getOccupations(): string[] {
    // Hardcoded for simplicity based on the task document
    return ['Cleaner', 'Doctor', 'Author', 'Farmer', 'Mechanic', 'Florist', 'Other'];
  }
}

export interface PremiumRequest {
  name: string;
  ageNextBirthday: number;
  dateOfBirth: string; // mm/YYYY
  usualOccupation: string;
  deathSumInsured: number;
}