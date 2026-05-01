import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ConnectionService } from '../../../core/service/connection-service.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-connection-status-component',
  imports: [CommonModule],
  templateUrl: './connection-status-component.component.html',
  styleUrl: './connection-status-component.component.css',
})
export class ConnectionStatusComponentComponent {
  isOnline = true;
  showOnlineToast = false;
  private destroy$ = new Subject<void>();
  private previousStatus = true;

  constructor(private connectionService: ConnectionService) {}

  ngOnInit(): void {
    this.connectionService.onlineStatus$
      .pipe(takeUntil(this.destroy$))
      .subscribe((status) => {
        // Show toast only when reconnecting (was offline, now online)
        if (!this.previousStatus && status) {
          this.showOnlineToast = true;
          setTimeout(() => {
            this.showOnlineToast = false;
          }, 3000); // Hide after 3 seconds
        }

        this.isOnline = status;
        this.previousStatus = status;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
