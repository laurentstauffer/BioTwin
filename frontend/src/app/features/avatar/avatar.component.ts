import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { WsService, BiometricData } from '../../core/services/ws.service';
import gsap from 'gsap';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.css']
})
export class AvatarComponent implements OnInit, OnDestroy {
  @ViewChild('canvasContainer', { static: true }) container!: ElementRef<HTMLDivElement>;
  
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private avatar?: THREE.Object3D;
  private animationId?: number;
  private pulseRings: THREE.Mesh[] = [];
  
  // Avatar body parts references for animations
  private leftLeg?: THREE.Mesh;
  private rightLeg?: THREE.Mesh;
  private body?: THREE.Mesh;
  private leftArm?: THREE.Mesh;
  private rightArm?: THREE.Mesh;
  
  currentBpm = 60;
  currentStress = 0;
  currentSleep = 100;
  isConnected = false;

  constructor(private wsService: WsService) {}

  ngOnInit(): void {
    this.initScene();
    this.createPlaceholderAvatar();
    this.animate();
    this.connectWebSocket();
  }

  private initScene(): void {
    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0e27);
    
    // Camera
    const width = this.container.nativeElement.clientWidth;
    const height = this.container.nativeElement.clientHeight;
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(0, 1.6, 4);
    this.camera.lookAt(0, 1, 0);
    
    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.container.nativeElement.appendChild(this.renderer.domElement);
    
    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    this.scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7);
    this.scene.add(directionalLight);
    
    const pointLight = new THREE.PointLight(0x00ffff, 1, 10);
    pointLight.position.set(0, 2, 2);
    this.scene.add(pointLight);
    
    // Handle window resize
    window.addEventListener('resize', () => this.onWindowResize());
  }

  private createPlaceholderAvatar(): void {
    // Create a simple humanoid placeholder
    const group = new THREE.Group();
    
    // Body
    const bodyGeometry = new THREE.CylinderGeometry(0.3, 0.35, 1, 8);
    const bodyMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      emissive: 0x00ffff,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.8
    });
    this.body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    this.body.position.y = 1;
    group.add(this.body);
    
    // Head
    const headGeometry = new THREE.SphereGeometry(0.25, 16, 16);
    const head = new THREE.Mesh(headGeometry, bodyMaterial);
    head.position.y = 1.75;
    group.add(head);
    
    // Arms
    const armGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.8, 8);
    this.leftArm = new THREE.Mesh(armGeometry, bodyMaterial);
    this.leftArm.position.set(-0.45, 1, 0);
    this.leftArm.rotation.z = Math.PI / 6;
    group.add(this.leftArm);
    
    this.rightArm = new THREE.Mesh(armGeometry, bodyMaterial);
    this.rightArm.position.set(0.45, 1, 0);
    this.rightArm.rotation.z = -Math.PI / 6;
    group.add(this.rightArm);
    
    // Legs - stored as references for animation
    const legGeometry = new THREE.CylinderGeometry(0.1, 0.08, 0.9, 8);
    this.leftLeg = new THREE.Mesh(legGeometry, bodyMaterial);
    this.leftLeg.position.set(-0.15, 0.25, 0);
    group.add(this.leftLeg);
    
    this.rightLeg = new THREE.Mesh(legGeometry, bodyMaterial);
    this.rightLeg.position.set(0.15, 0.25, 0);
    group.add(this.rightLeg);
    
    // Wireframe outline
    const wireframeGeometry = new THREE.EdgesGeometry(bodyGeometry);
    const wireframeMaterial = new THREE.LineBasicMaterial({ color: 0x00ffff });
    const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
    this.body.add(wireframe);
    
    this.avatar = group;
    this.scene.add(group);
    
    // Add pulsating rings for heart rate visualization
    this.createPulseRings();
  }

  private createPulseRings(): void {
    // Create 3 concentric rings that will pulse with the heart rate
    const ringCount = 3;
    for (let i = 0; i < ringCount; i++) {
      const ringGeometry = new THREE.RingGeometry(
        0.8 + i * 0.4,  // inner radius
        0.9 + i * 0.4,  // outer radius
        32              // segments
      );
      
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6666,
        transparent: true,
        opacity: 0.3 - i * 0.1,
        side: THREE.DoubleSide
      });
      
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = -Math.PI / 2; // Horizontal on the ground
      ring.position.y = 0.05; // Just above ground
      
      this.pulseRings.push(ring);
      this.scene.add(ring);
    }
  }

  private connectWebSocket(): void {
    this.wsService.connect();
    this.wsService.onMessage().subscribe(data => {
      this.isConnected = true;
      this.onDataReceived(data);
    });
  }

  private onDataReceived(data: BiometricData): void {
    this.currentBpm = data.bpm;
    this.currentStress = data.stress;
    this.currentSleep = data.sleep;
    
    if (this.avatar) {
      // Update pulse rings color and animation
      this.updatePulseRings();
      
      // Add pulsating halo effect based on BPM
      this.addHeartRateVisualization();
      
      // Glow based on stress
      this.avatar.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          const material = child.material as THREE.MeshPhongMaterial;
          const intensity = Math.min(0.8, this.currentStress);
          material.emissiveIntensity = intensity;
          
          // Color shift: cyan -> red based on stress
          const hue = (1 - this.currentStress) * 0.5; // 0.5 = cyan, 0 = red
          material.emissive.setHSL(hue, 1, 0.5);
        }
      });
      
      // Posture based on sleep level with sitting position
      this.updatePosture();
    }
  }

  private animate(): void {
    this.animationId = requestAnimationFrame(() => this.animate());
    
    // Gentle rotation
    if (this.avatar) {
      this.avatar.rotation.y += 0.002;
    }
    
    this.renderer.render(this.scene, this.camera);
  }

  private onWindowResize(): void {
    const width = this.container.nativeElement.clientWidth;
    const height = this.container.nativeElement.clientHeight;
    
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    
    this.renderer.setSize(width, height);
  }

  getPostureLevel(): string {
    if (this.currentSleep >= 80) return 'excellent';
    if (this.currentSleep >= 60) return 'good';
    if (this.currentSleep >= 40) return 'moderate';
    if (this.currentSleep >= 20) return 'poor';
    return 'critical';
  }

  getPostureText(): string {
    if (this.currentSleep >= 70) return '🧍 Standing Upright';
    if (this.currentSleep >= 40) return '🪑 Sitting - Tired';
    if (this.currentSleep >= 20) return '🙇 Slouching - Very Tired';
    return '🛌 Lying Down - Critical Fatigue!';
  }
  
  private updatePosture(): void {
    if (!this.avatar || !this.leftLeg || !this.rightLeg || !this.body) return;
    
    // Define posture thresholds
    // Sleep >= 70: Standing (normal)
    // Sleep 40-69: Sitting (knees bent)
    // Sleep 20-39: Slouching while sitting
    // Sleep < 20: Lying down
    
    if (this.currentSleep >= 70) {
      // STANDING POSITION
      // Reset all rotations and positions
      gsap.to(this.avatar.rotation, {
        x: 0,
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(this.avatar.position, {
        y: 0,
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(this.leftLeg.rotation, {
        x: 0,
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(this.rightLeg.rotation, {
        x: 0,
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(this.body.position, {
        y: 1,
        duration: 1,
        ease: 'power2.out'
      });
      
    } else if (this.currentSleep >= 40) {
      // SITTING POSITION - Bend knees
      const sitIntensity = (70 - this.currentSleep) / 30; // 0 to 1
      const kneeBend = sitIntensity * (Math.PI / 2.5); // Bend up to ~72 degrees
      
      // Lower the avatar
      gsap.to(this.avatar.position, {
        y: -0.3 * sitIntensity,
        duration: 1,
        ease: 'power2.out'
      });
      
      // Bend the knees (rotate legs forward)
      gsap.to(this.leftLeg.rotation, {
        x: kneeBend,
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(this.rightLeg.rotation, {
        x: kneeBend,
        duration: 1,
        ease: 'power2.out'
      });
      
      // Lower the body slightly
      gsap.to(this.body.position, {
        y: 1 - (0.2 * sitIntensity),
        duration: 1,
        ease: 'power2.out'
      });
      
      // Keep avatar upright (no tilt)
      gsap.to(this.avatar.rotation, {
        x: 0,
        duration: 1,
        ease: 'power2.out'
      });
      
    } else if (this.currentSleep >= 20) {
      // SLOUCHING WHILE SITTING
      const slouchIntensity = (40 - this.currentSleep) / 20; // 0 to 1
      
      // Lower more
      gsap.to(this.avatar.position, {
        y: -0.3 - (0.2 * slouchIntensity),
        duration: 1,
        ease: 'power2.out'
      });
      
      // Keep knees bent
      gsap.to(this.leftLeg.rotation, {
        x: Math.PI / 2.5,
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(this.rightLeg.rotation, {
        x: Math.PI / 2.5,
        duration: 1,
        ease: 'power2.out'
      });
      
      // Slouch forward
      gsap.to(this.avatar.rotation, {
        x: slouchIntensity * (Math.PI / 8),
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(this.body.position, {
        y: 0.8,
        duration: 1,
        ease: 'power2.out'
      });
      
    } else {
      // LYING DOWN - Critical fatigue
      const lyingIntensity = (20 - this.currentSleep) / 20; // 0 to 1
      const tilt = lyingIntensity * (Math.PI / 2); // Up to 90 degrees
      
      gsap.to(this.avatar.rotation, {
        x: tilt,
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(this.avatar.position, {
        y: -0.5 - (0.3 * lyingIntensity),
        duration: 1,
        ease: 'power2.out'
      });
      
      // Straighten legs when lying down
      gsap.to(this.leftLeg.rotation, {
        x: 0,
        duration: 1,
        ease: 'power2.out'
      });
      
      gsap.to(this.rightLeg.rotation, {
        x: 0,
        duration: 1,
        ease: 'power2.out'
      });
    }
  }

  getBpmLevel(): string {
    if (this.currentBpm <= 100) return 'normal';
    if (this.currentBpm <= 120) return 'elevated';
    if (this.currentBpm <= 150) return 'high';
    return 'critical';
  }

  private addHeartRateVisualization(): void {
    // Add a pulsating ring around the avatar based on heart rate
    const bpmIntensity = Math.min((this.currentBpm - 60) / 100, 1);
    
    // Traverse all meshes in the avatar
    this.avatar?.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshPhongMaterial) {
        // Create a pulsating outer glow effect
        const pulseScale = 1 + (bpmIntensity * 0.05);
        gsap.to(child.scale, {
          x: pulseScale,
          y: pulseScale,
          z: pulseScale,
          duration: 60 / this.currentBpm, // Duration based on BPM
          yoyo: true,
          repeat: -1,
          ease: 'power1.inOut'
        });
      }
    });
  }

  private updatePulseRings(): void {
    // Update ring colors based on BPM level
    const level = this.getBpmLevel();
    let color: number;
    let baseOpacity: number;
    
    switch(level) {
      case 'normal':
        color = 0x66ff66; // Green
        baseOpacity = 0.3;
        break;
      case 'elevated':
        color = 0xffc800; // Yellow
        baseOpacity = 0.4;
        break;
      case 'high':
        color = 0xff6400; // Orange
        baseOpacity = 0.5;
        break;
      case 'critical':
        color = 0xff0000; // Red
        baseOpacity = 0.6;
        break;
      default:
        color = 0xff6666;
        baseOpacity = 0.3;
    }
    
    // Animate each ring with a cascading pulse effect
    this.pulseRings.forEach((ring, index) => {
      const material = ring.material as THREE.MeshBasicMaterial;
      material.color.setHex(color);
      
      // Delay each ring slightly for a wave effect
      const delay = index * 0.15;
      const pulseDuration = 60 / this.currentBpm; // Duration based on BPM
      
      // Scale animation
      gsap.to(ring.scale, {
        x: 1.3,
        y: 1.3,
        z: 1.3,
        duration: pulseDuration,
        delay: delay,
        yoyo: true,
        repeat: -1,
        ease: 'power2.out'
      });
      
      // Opacity animation
      gsap.to(material, {
        opacity: baseOpacity + 0.2,
        duration: pulseDuration / 2,
        delay: delay,
        yoyo: true,
        repeat: -1,
        ease: 'power2.inOut'
      });
    });
  }

  ngOnDestroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    
    // Clean up pulse rings
    this.pulseRings.forEach(ring => {
      ring.geometry.dispose();
      (ring.material as THREE.Material).dispose();
      this.scene.remove(ring);
    });
    
    this.wsService.disconnect();
    this.renderer.dispose();
  }
}
