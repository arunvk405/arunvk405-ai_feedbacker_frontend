import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-feedback',
  standalone: true,
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.scss'],
  imports: [CommonModule, FormsModule]
})
export class FeedbackComponent {
  feedbackText = '';
  result: string | null = null;
  loading = false;

  constructor(private http: HttpClient) { }

  analyzeFeedback() {
    this.loading = true;
    this.result = null;

    this.http.post<any>('http://localhost:3000/feedback/analyze', { text: this.feedbackText })
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.result = res.result;
            this.loading = false;
          }
          else {
            this.result = res.error
            this.loading = false;
          }
        },
        error: (err) => {
          console.error(err)
          this.result = 'Error analyzing feedback.';
          this.loading = false;
        }
      });
  }
}
