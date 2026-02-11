import { RaffleService } from './../services/raffle-service';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-raffle',
  imports: [CommonModule],
  templateUrl: './raffle.html',
  styleUrl: './raffle.scss',
})
export class Raffle implements OnInit{
  private raffleService = inject(RaffleService);
  number$ = this.raffleService.numbers$();
  ngOnInit() {
    this.raffleService.connect();
  }
  start(){
    this.raffleService.start();
    console.log('startttttt');
  }
  stop(){
    this.raffleService.stop();
    console.log('stopppppp');
  }

}
