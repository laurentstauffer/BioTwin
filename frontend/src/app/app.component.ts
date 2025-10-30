import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvatarComponent } from './features/avatar/avatar.component';
import { AvatarHudComponent } from './features/avatar/avatar-hud.component';
import { WsService, BiometricData } from './core/services/ws.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AvatarComponent, AvatarHudComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  currentData: BiometricData = {
    bpm: 0,
    stress: 0,
    sleep: 0,
    timestamp: new Date().toISOString()
  };
  
  isConnected = false;
  private subscription?: Subscription;

  constructor(private wsService: WsService) {}

  ngOnInit(): void {
    this.wsService.connect();
    this.subscription = this.wsService.onMessage().subscribe(data => {
      this.currentData = data;
      this.isConnected = this.wsService.isConnected();
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    this.wsService.disconnect();
  }
}
