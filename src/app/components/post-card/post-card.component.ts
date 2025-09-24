import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-post-card',
  imports: [],
  templateUrl: './post-card.component.html',
  styleUrl: './post-card.component.css'
})
export class PostCardComponent {
  @Input() countryFrom = '';
  @Input() amount = '';
  @Input() rate = '';
  @Input() date = '';
  @Input() countryTo = '';
  @Input() amountTo = '';
}

