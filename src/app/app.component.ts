import { Component } from '@angular/core';
import { FeedbackComponent } from "./feedback/feedback.component";

@Component({
  selector: 'app-root',
  imports: [ FeedbackComponent,FeedbackComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'frontend';
}
