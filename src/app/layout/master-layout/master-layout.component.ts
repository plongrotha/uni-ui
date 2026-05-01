import { Component, OnInit, HostListener } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-master-layout',
  imports: [RouterModule, SidebarComponent, TopbarComponent, CommonModule],
  templateUrl: './master-layout.component.html',
  styleUrls: ['./master-layout.component.css'],
})
export class MasterLayoutComponent implements OnInit {
  sidebarCollapsed = false;
  isMobileMenuOpen = false;
  private readonly SIDEBAR_STATE_KEY = 'sidebarCollapsed';

  ngOnInit() {
    this.checkScreenSize();
  }

  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  private checkScreenSize() {
    const isMobile = window.innerWidth < 768; // md breakpoint
    if (isMobile) {
      this.sidebarCollapsed = true;
      this.isMobileMenuOpen = false;
    } else {
      // Load saved state for desktop
      const savedState = localStorage.getItem(this.SIDEBAR_STATE_KEY);
      if (savedState !== null) {
        this.sidebarCollapsed = savedState === 'true';
      }
      this.isMobileMenuOpen = false;
    }
  }

  toggleSidebar() {
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
      // On mobile, toggle the overlay menu
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    } else {
      // On desktop, toggle collapse state
      this.sidebarCollapsed = !this.sidebarCollapsed;
      localStorage.setItem(
        this.SIDEBAR_STATE_KEY,
        String(this.sidebarCollapsed),
      );
    }
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }
}
