import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameService } from './game.service';

describe('GameService', () => {
  let component: GameService;
  let fixture: ComponentFixture<GameService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GameService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
