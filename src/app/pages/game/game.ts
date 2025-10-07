import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-game',
  standalone: true,
  templateUrl: './game.html',
  styleUrls: ['./game.css'],
  imports: [CommonModule, FormsModule],
})
export class Game {
  guess: number | null = null;
  message = '';
  gameOver = false;

  constructor(private gameService: GameService) {}

  checkGuess() {
    if (this.guess == null) return;
    this.message = this.gameService.checkGuess(this.guess);
    if (this.message.includes('Correct')) this.gameOver = true;
  }

  showNumber() {
    this.message = this.gameService.revealNumber();
    this.gameOver = true;
  }

  playAgain() {
    this.gameService.reset();
    this.guess = null;
    this.message = '';
    this.gameOver = false;
  }
}
