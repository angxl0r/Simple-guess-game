import { Injectable } from '@angular/core';

export interface HistoryItem {
  number: number;
  result: 'guessed' | 'not guessed';
}

@Injectable({ providedIn: 'root' })
export class GameService {
  private secretNumber = this.nextNumber();
  private history: HistoryItem[] = [];


  private nextNumber(): number {
    return Math.floor(Math.random() * 10) + 1;
  }


  checkGuess(guess: number | string): string {
    const g = Number(guess);

    if (!Number.isFinite(g) || g < 1 || g > 10) {
      return 'Please enter a valid number between 1 and 10.';
    }

    if (g < this.secretNumber) return 'The number is larger';
    if (g > this.secretNumber) return 'The number is smaller';


    this.history.push({ number: this.secretNumber, result: 'guessed' });
    return 'Correct! You guessed the number!';
  }


  revealNumber(): string {
    const n = this.secretNumber;
    this.history.push({ number: n, result: 'not guessed' });
    return `The number was ${n}.`;
  }


  reset(): void {
    this.secretNumber = this.nextNumber();
  }


  getHistory(): HistoryItem[] {
    return this.history;
  }

  clearHistory(): void {
    this.history = [];
  }
}
