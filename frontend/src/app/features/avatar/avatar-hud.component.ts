import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar-hud',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar-hud.component.html',
  styleUrls: ['./avatar-hud.component.css']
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
