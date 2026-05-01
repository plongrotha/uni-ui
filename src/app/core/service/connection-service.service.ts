import { Injectable } from '@angular/core';
import { BehaviorSubject, fromEvent, merge, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root',
})
export class ConnectionService {
  private onlineSubject = new BehaviorSubject<boolean>(navigator.onLine);
  public onlineStatus$ = this.onlineSubject.asObservable();
  constructor() {
    this.initConnectionListener();
  }

  private initConnectionListener(): void {
    // Listen to online/offline events
    const online$ = fromEvent(window, 'online').pipe(map(() => true));
    const offline$ = fromEvent(window, 'offline').pipe(map(() => false));

    merge(online$, offline$).subscribe((status) => {
      this.onlineSubject.next(status);
    });
  }

  isOnline(): boolean {
    return this.onlineSubject.value;
  }
}
