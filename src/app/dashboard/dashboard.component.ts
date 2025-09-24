import { Component, HostListener } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { PostListComponent } from '../components/post-list/post-list.component';
import { CreatePostComponent } from '../posts/create-post/create-post.component';
import { MatDrawer, MatDrawerContainer, MatDrawerContent, MatSidenav, MatSidenavModule } from "@angular/material/sidenav";
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [HeaderComponent, MatDrawer, MatDrawerContainer, RouterLinkActive, MatDrawerContent, MatSidenavModule, RouterOutlet, RouterLink, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
   isMobile = false;

  constructor() {
    this.checkScreenSize();
  }

  @HostListener('window:resize', [])
  onResize() {
    this.checkScreenSize();
  }

  private checkScreenSize() {
    this.isMobile = window.innerWidth < 768; // lg breakpoint
  }
}
