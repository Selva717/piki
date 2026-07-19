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
  dodge: boolean = false;
  blinkNo: boolean = false;
  noSaid: boolean = false;
  noSaidAns: string = "I know you don't love me anymore💔💔💔";
  submitAnswer() {
    this.submited = true;
    const normalized = this.answer.trim().toLowerCase();

    if (!normalized) {
      this.wrongAnswer = true;
      this.matchedResponse = false;
      this.noSaid = false;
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
      'meet',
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
      this.noSaid = false;
      this.respondMessage = 'Correct! You remembered the special day ❤️';
    } else {
      this.wrongAnswer = true;
      this.matchedResponse = false;
      this.noSaid = false;
      this.respondMessage = 'So you forgot what day it is 💔💔';
    }
  }
  reload() {
    window.location.reload();
  }

  yesSubmited() {
    // Instead of submitting, trigger blink on No button
    this.blinkNo = true;
    this.dodge = !this.dodge;

    // Optional: stop blinking after 3 seconds
    setTimeout(() => {
      this.blinkNo = false;
    }, 3000);
  }

  noSubmited() {
    this.noSaid = true;
    this.wrongAnswer = false;
    this.matchedResponse = false;
    this.submited = true;
  }
}
