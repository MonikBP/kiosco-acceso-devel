import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize, timer } from 'rxjs';
import { CheckInService } from './services/check-in.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  accessCode = '';
  message = '';
  messageType: 'success' | 'error' | '' = '';
  isLoading = false;

  constructor(private checkInService: CheckInService) {}

  onCheckIn(): void {
    const code = this.accessCode.trim();

    if (!code || this.isLoading) {
      return;
    }

    this.isLoading = true;
    this.message = '';
    this.messageType = '';

    this.checkInService.checkIn(code)
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.clearScreenAfterDelay();
        })
      )
      .subscribe({
        next: (response) => {
          this.message = response.message;
          this.messageType = response.success ? 'success' : 'error';
        },
        error: (error) => {
          this.message = error.error?.message || 'Acceso denegado / Código inválido';
          this.messageType = 'error';
        }
      });
  }

  private clearScreenAfterDelay(): void {
    timer(3000).subscribe(() => {
      this.accessCode = '';
      this.message = '';
      this.messageType = '';
    });
  }
}