import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../api';

@Component({
  imports: [],
  selector: 'app-single-page',
  styleUrl: './single-page.css',
  templateUrl: './single-page.html',
})
export class SinglePage {
  product: any;
  id: any;
  constructor(private api_service: Api, private cdr: ChangeDetectorRef, private ar: ActivatedRoute) { }
  ngOnInit(){
    this.id = this.ar.snapshot.params['id']
    this.api_service.getProductId(this.id).subscribe((res: any) => {
      this.product = res;
      this.cdr.detectChanges();
    })  
  }
}