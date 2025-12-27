import { Component } from '@angular/core';
import { RealtimeSyncService } from './services/realtime-sync.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(sync: RealtimeSyncService) {
    sync.start();
  }
}
