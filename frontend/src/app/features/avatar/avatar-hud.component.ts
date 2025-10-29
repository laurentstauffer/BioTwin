import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar-hud',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="hud-container">
      <!-- BPM Panel -->
      <div class="hud-panel">
        <div class="metric-label">Heart Rate</div>
        <div class="metric-value glow-text">{{ bpm }}</div>
        <div class="metric-unit">BPM</div>
        <svg class="ring" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" 
                  class="ring-background"/>
          <circle cx="50" cy="50" r="45" 
                  class="ring-progress"
                  [attr.stroke-dashoffset]="getRingOffset(bpm, 50, 150)"/>
        </svg>
      </div>

      <!-- Stress Panel -->
      <div class="hud-panel">
        <div class="metric-label">Stress Level</div>
        <div class="metric-value glow-text" 
             [style.color]="getStressColor()">
          {{ (stress * 100).toFixed(0) }}%
        </div>
        <div class="stress-bar">
          <div class="stress-fill" 
               [style.width.%]="stress * 100"
               [style.background]="getStressColor()"></div>
        </div>
      </div>

      <!-- Sleep Panel -->
      <div class="hud-panel">
        <div class="metric-label">Sleep Quality</div>
        <div class="metric-value glow-text">{{ sleep.toFixed(0) }}</div>
        <div class="metric-unit">/ 100</div>
        <div class="quality-indicator">
          <div class="quality-bar" 
               *ngFor="let bar of [1,2,3,4,5]"
               [class.active]="bar <= (sleep / 20)"></div>
        </div>
      </div>

      <!-- Timestamp -->
      <div class="timestamp">
        Last Update: {{ timestamp | date:'HH:mm:ss' }}
      </div>
    </div>
  `,
  styles: [`
    .hud-container {
      position: absolute;
      right: 20px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      gap: 20px;
      width: 250px;
    }

    .hud-panel {
      background: rgba(10, 14, 39, 0.85);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(0, 255, 255, 0.3);
      border-radius: 15px;
      padding: 20px;
      position: relative;
      box-shadow: 0 0 20px rgba(0, 255, 255, 0.2);
    }

    .metric-label {
      font-size: 0.85rem;
      color: #8892b0;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 10px;
    }

    .metric-value {
      font-size: 3rem;
      font-weight: bold;
      color: #00ffff;
      text-shadow: 0 0 20px rgba(0, 255, 255, 0.8);
      line-height: 1;
    }

    .metric-unit {
      font-size: 0.9rem;
      color: #64748b;
      margin-top: 5px;
    }

    .ring {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 80px;
      height: 80px;
      transform: rotate(-90deg);
    }

    .ring-background {
      fill: none;
      stroke: rgba(100, 116, 139, 0.2);
      stroke-width: 4;
    }

    .ring-progress {
      fill: none;
      stroke: #00ffff;
      stroke-width: 4;
      stroke-linecap: round;
      stroke-dasharray: 283;
      transition: stroke-dashoffset 0.3s ease;
      filter: drop-shadow(0 0 5px #00ffff);
    }

    .stress-bar {
      width: 100%;
      height: 8px;
      background: rgba(100, 116, 139, 0.3);
      border-radius: 4px;
      overflow: hidden;
      margin-top: 15px;
    }

    .stress-fill {
      height: 100%;
      transition: width 0.3s ease, background 0.3s ease;
      border-radius: 4px;
      box-shadow: 0 0 10px currentColor;
    }

    .quality-indicator {
      display: flex;
      gap: 5px;
      margin-top: 15px;
    }

    .quality-bar {
      flex: 1;
      height: 20px;
      background: rgba(100, 116, 139, 0.3);
      border-radius: 3px;
      transition: background 0.3s ease;
    }

    .quality-bar.active {
      background: linear-gradient(135deg, #00ffff, #0080ff);
      box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
    }

    .timestamp {
      text-align: center;
      font-size: 0.75rem;
      color: #64748b;
      padding: 10px;
      background: rgba(10, 14, 39, 0.5);
      border-radius: 10px;
      border: 1px solid rgba(100, 116, 139, 0.2);
    }

    @media (max-width: 768px) {
      .hud-container {
        width: 200px;
        right: 10px;
      }
      
      .metric-value {
        font-size: 2rem;
      }
      
      .ring {
        width: 60px;
        height: 60px;
      }
    }
  `]
})
export class AvatarHudComponent {
  @Input() bpm: number = 0;
  @Input() stress: number = 0;
  @Input() sleep: number = 0;
  @Input() timestamp: string = '';

  getRingOffset(value: number, min: number, max: number): number {
    const percentage = Math.max(0, Math.min(1, (value - min) / (max - min)));
    const circumference = 2 * Math.PI * 45;
    return circumference * (1 - percentage);
  }

  getStressColor(): string {
    if (this.stress < 0.3) return '#00ff00';
    if (this.stress < 0.6) return '#ffff00';
    return '#ff0000';
  }
}
