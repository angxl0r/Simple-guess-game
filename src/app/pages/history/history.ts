import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-history',
  standalone: true,
  templateUrl: './history.html',
  styleUrls: ['./history.css'],
  imports: [CommonModule],
})
export class History {
  constructor(public gameService: GameService) {}
}
