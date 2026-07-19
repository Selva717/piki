import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [FormsModule],
})
export class AppComponent {
  answer: string = '';
  respondMessage: string = '';
  submited: boolean = false;
  matchedResponse: boolean = false;
  wrongAnswer: boolean = false;

  submitAnswer() {
    this.submited = true;
    const normalized = this.answer.trim().toLowerCase();

    if (!normalized) {
      this.wrongAnswer = true;
      this.matchedResponse = false;
      this.respondMessage = 'So you forgot what day it is 💔💔';
      return;
    }

    // Keywords you want to detect
    const keywords = [
      'anniversary',
      'day we met',
      'we met',
      'first day',
      '1 st day',
    ];

    // Check for any 5-letter substring match
    const matched = keywords.some((keyword) => {
      // Break keyword into chunks of 5 letters
      for (let i = 0; i <= keyword.length - 5; i++) {
        const chunk = keyword.substring(i, i + 5);
        if (normalized.includes(chunk)) {
          return true;
        }
      }
      return false;
    });

    if (matched) {
      this.matchedResponse = true;
      this.wrongAnswer = false;
      this.respondMessage = 'Correct! You remembered the special day ❤️';
    } else {
      this.wrongAnswer = true;
      this.matchedResponse = false;
      this.respondMessage = 'So you forgot what day it is 💔💔';
    }
  }
  reload() {
    window.location.reload();
  }
}
