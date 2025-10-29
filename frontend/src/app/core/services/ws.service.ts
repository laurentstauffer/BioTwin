import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

export interface BiometricData {
  bpm: number;
  stress: number;
  sleep: number;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class WsService {
  private socket?: WebSocket;
  private messageSubject = new Subject<BiometricData>();

  connect(url: string = 'ws://localhost:8080/ws/live'): void {
    if (this.socket) {
      this.socket.close();
    }

    this.socket = new WebSocket(url);

    this.socket.onopen = () => {
      console.log('WebSocket connected');
    };

    this.socket.onmessage = (event) => {
      try {
        const data: BiometricData = JSON.parse(event.data);
        this.messageSubject.next(data);
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    this.socket.onclose = () => {
      console.log('WebSocket disconnected');
      // Auto-reconnect after 3 seconds
      setTimeout(() => this.connect(url), 3000);
    };
  }

  onMessage(): Observable<BiometricData> {
    return this.messageSubject.asObservable();
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.close();
      this.socket = undefined;
    }
  }

  isConnected(): boolean {
    return this.socket?.readyState === WebSocket.OPEN;
  }
}
