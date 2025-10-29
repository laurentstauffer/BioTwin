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
  template: `
    <div class="app-container">
      <!-- Header -->
      <header class="app-header">
        <h1 class="app-title glow-text">
          <span class="icon">⚡</span>
          BioTwin — My Digital Twin
        </h1>
        <div class="header-info">
          <span class="status-indicator" [class.active]="isConnected"></span>
          <span>{{ isConnected ? 'Live Data' : 'Disconnected' }}</span>
        </div>
      </header>

      <!-- Main Content -->
      <main class="app-main">
        <!-- Avatar Section (70%) -->
        <section class="avatar-section">
          <app-avatar></app-avatar>
        </section>

        <!-- HUD Section (30%) -->
        <section class="hud-section">
          <app-avatar-hud
            [bpm]="currentData.bpm"
            [stress]="currentData.stress"
            [sleep]="currentData.sleep"
            [timestamp]="currentData.timestamp">
          </app-avatar-hud>
        </section>
      </main>

      <!-- Footer -->
      <footer class="app-footer">
        <p>Real-time biometric visualization | Powered by Angular + Three.js + Spring Boot</p>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      width: 100%;
      height: 100vh;
      display: flex;
      flex-direction: column;
      background: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%);
      color: #ffffff;
      overflow: hidden;
    }

    .app-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 40px;
      background: rgba(10, 14, 39, 0.8);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(0, 255, 255, 0.2);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      z-index: 100;
    }

    .app-title {
      font-size: 1.8rem;
      font-weight: 700;
      margin: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      color: #00ffff;
      text-shadow: 0 0 20px rgba(0, 255, 255, 0.8);
    }

    .icon {
      font-size: 2rem;
      animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.7; transform: scale(1.1); }
    }

    .header-info {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.9rem;
      color: #8892b0;
    }

    .status-indicator {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #ff4444;
      box-shadow: 0 0 10px rgba(255, 68, 68, 0.5);
      animation: blink 1s ease-in-out infinite;
    }

    .status-indicator.active {
      background: #44ff44;
      box-shadow: 0 0 10px rgba(68, 255, 68, 0.8);
      animation: none;
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

    .app-main {
      flex: 1;
      display: flex;
      position: relative;
      overflow: hidden;
    }

    .avatar-section {
      flex: 0 0 70%;
      position: relative;
    }

    .hud-section {
      flex: 0 0 30%;
      position: relative;
      padding: 20px;
    }

    .app-footer {
      padding: 15px 40px;
      text-align: center;
      background: rgba(10, 14, 39, 0.8);
      backdrop-filter: blur(10px);
      border-top: 1px solid rgba(0, 255, 255, 0.2);
      font-size: 0.85rem;
      color: #64748b;
    }

    @media (max-width: 768px) {
      .app-header {
        padding: 15px 20px;
        flex-direction: column;
        gap: 10px;
      }

      .app-title {
        font-size: 1.4rem;
      }

      .app-main {
        flex-direction: column;
      }

      .avatar-section {
        flex: 0 0 60%;
      }

      .hud-section {
        flex: 0 0 40%;
        padding: 10px;
      }

      .app-footer {
        padding: 10px 20px;
        font-size: 0.75rem;
      }
    }
  `]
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
