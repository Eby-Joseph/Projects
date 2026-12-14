import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { Accordian } from '../accordian/accordian';

@Component({
  imports: [Carousel, Accordian],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
