import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {
  @Input() collapsed: boolean = false;
  @Input() isMobileMenuOpen: boolean = false;

  menuItems = [
    { label: 'Dashboard', icon: '🏠', route: '/dashboard' },
    { label: 'Students', icon: '👥', route: '/students' },
    { label: 'Assign Score', icon: '📝', route: '/assign-score' },
    { label: 'Courses', icon: '📚', route: '/courses' },
    { label: 'Classes', icon: '🏫', route: '/classes' },
    { label: 'Assign', icon: '📝', route: '/assign' },
    { label: 'Teacher', icon: '👨‍🏫', route: '/teacher' },
    { label: 'Reports', icon: '📊', route: '/reports' },
    { label: 'Settings', icon: '⚙️', route: '/settings' },
  ];
}
