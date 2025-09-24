import { Component } from '@angular/core';
import { PostCardComponent } from '../post-card/post-card.component';
import { CreatePostComponent } from '../../posts/create-post/create-post.component';

@Component({
  selector: 'app-post-list',
  imports: [PostCardComponent, CreatePostComponent],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.css'
})
export class PostListComponent {
  posts = [
    { countryFrom: 'Canada', amount: '3 000 CAD', rate: '1 CAD = 465 XAF', date: '10/08/2024', countryTo: 'Cameroun', amountTo: '1 395 000 XAF' },
    { countryFrom: 'Canada', amount: '2 000 CAD', rate: '1 CAD = 465 XAF', date: '12/08/2024', countryTo: 'Cameroun', amountTo: '930 000 XAF' },
    { countryFrom: 'Canada', amount: '5 000 CAD', rate: '1 CAD = 465 XAF', date: '15/08/2024', countryTo: 'Cameroun', amountTo: '2 325 000 XAF' },
    { countryFrom: 'Canada', amount: '1 500 CAD', rate: '1 CAD = 465 XAF', date: '18/08/2024', countryTo: 'Cameroun', amountTo: '697 500 XAF' },
    { countryFrom: 'Canada', amount: '4 000 CAD', rate: '1 CAD = 465 XAF', date: '20/08/2024', countryTo: 'Cameroun', amountTo: '1 860 000 XAF' },
    { countryFrom: 'Canada', amount: '2 500 CAD', rate: '1 CAD = 465 XAF', date: '22/08/2024', countryTo: 'Cameroun', amountTo: '1 162 500 XAF' },
    { countryFrom: 'Canada', amount: '3 500 CAD', rate: '1 CAD = 465 XAF', date: '25/08/2024', countryTo: 'Cameroun', amountTo: '1 627 500 XAF' },
    { countryFrom: 'Canada', amount: '6 000 CAD', rate: '1 CAD = 465 XAF', date: '28/08/2024', countryTo: 'Cameroun', amountTo: '2 790 000 XAF' },
    { countryFrom: 'Canada', amount: '1 000 CAD', rate: '1 CAD = 465 XAF', date: '30/08/2024', countryTo: 'Cameroun', amountTo: '465 000 XAF' },
    { countryFrom: 'Canada', amount: '7 000 CAD', rate: '1 CAD = 465 XAF', date: '01/09/2024', countryTo: 'Cameroun', amountTo: '3 255 000 XAF' },
    { countryFrom: 'Canada', amount: '8 000 CAD', rate: '1 CAD = 465 XAF', date: '03/09/2024', countryTo: 'Cameroun', amountTo: '3 720 000 XAF' }
  ];
}
