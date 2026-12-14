import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  cards: any[] = [];
  constructor(private api_service: Api, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.api_service.getProducts().subscribe((res: any) => {
      this.cards = res;
      this.cdr.detectChanges();
    });
  }
}
