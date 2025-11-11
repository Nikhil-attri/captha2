/**
 * Tracks user behavior in real-time to detect bot patterns
 */

import { BehaviorSample } from './data-generator';

interface MouseEvent {
  x: number;
  y: number;
  timestamp: number;
}

interface KeyEvent {
  key: string;
  timestamp: number;
  isBackspace: boolean;
}

interface ClickEvent {
  timestamp: number;
  x: number;
  y: number;
}

export class BehaviorTracker {
  private mouseEvents: MouseEvent[] = [];
  private keyEvents: KeyEvent[] = [];
  private clickEvents: ClickEvent[] = [];
  private focusChangeTime: number = 0;
  private lastFocusedElement: HTMLElement | null = null;
  private focusTimings: number[] = [];
  private scrollEvents: number[] = [];
  private startTime: number = Date.now();
  private isListening: boolean = false;

  /**
   * Start tracking user behavior
   */
  startTracking(): void {
    if (this.isListening) return;
    
    this.isListening = true;
    this.startTime = Date.now();
    
    // Track mouse movement
    document.addEventListener('mousemove', (e) => this.trackMouseMove(e));
    
    // Track clicks
    document.addEventListener('click', (e) => this.trackClick(e));
    
    // Track keyboard input
    document.addEventListener('keydown', (e) => this.trackKeyDown(e));
    
    // Track focus changes
    document.addEventListener('focus', (e) => this.trackFocus(e), true);
    
    // Track scrolling
    document.addEventListener('scroll', () => this.trackScroll());
  }

  /**
   * Stop tracking
   */
  stopTracking(): void {
    this.isListening = false;
    // Note: In a real app, you'd remove event listeners here
  }

  /**
   * Extract behavioral features from collected data
   */
  extractFeatures(): number[] {
    return [
      this.calculateMouseSmoothness(),
      this.calculateMouseVelocityVariance(),
      this.calculateCurveRatio(),
      this.calculateClickIntervalVariance(),
      this.calculateClickPressureVariance(),
      this.calculateDoubleClickFrequency(),
      this.calculateKeyPressVariance(),
      this.calculatePauseBetweenKeys(),
      this.calculateBackspaceFrequency(),
      this.calculateFocusTimeDistribution(),
      this.calculateScrollPauseFrequency(),
      this.calculateResponseLatency(),
      this.calculateTaskCompletionVariance(),
      this.calculateReadingPattern(),
      this.calculateAttentionDistraction(),
    ];
  }

  private trackMouseMove(event: MouseEvent): void {
    this.mouseEvents.push({
      x: event.clientX,
      y: event.clientY,
      timestamp: Date.now(),
    });
    
    // Keep only last 1000 events to save memory
    if (this.mouseEvents.length > 1000) {
      this.mouseEvents.shift();
    }
  }

  private trackClick(event: MouseEvent): void {
    this.clickEvents.push({
      x: event.clientX,
      y: event.clientY,
      timestamp: Date.now(),
    });
  }

  private trackKeyDown(event: KeyboardEvent): void {
    this.keyEvents.push({
      key: event.key,
      timestamp: Date.now(),
      isBackspace: event.key === 'Backspace',
    });
  }

  private trackFocus(event: Event): void {
    const now = Date.now();
    if (this.lastFocusedElement !== null && this.focusChangeTime > 0) {
      this.focusTimings.push(now - this.focusChangeTime);
    }
    this.focusChangeTime = now;
    this.lastFocusedElement = event.target as HTMLElement;
  }

  private trackScroll(): void {
    this.scrollEvents.push(Date.now());
  }

  private calculateMouseSmoothness(): number {
    if (this.mouseEvents.length < 3) return 0.5;
    
    let smoothnessScore = 0;
    let count = 0;
    
    for (let i = 1; i < this.mouseEvents.length - 1; i++) {
      const prev = this.mouseEvents[i - 1];
      const curr = this.mouseEvents[i];
      const next = this.mouseEvents[i + 1];
      
      const dx1 = curr.x - prev.x;
      const dy1 = curr.y - prev.y;
      const dx2 = next.x - curr.x;
      const dy2 = next.y - curr.y;
      
      const angle1 = Math.atan2(dy1, dx1);
      const angle2 = Math.atan2(dy2, dx2);
      
      const angleDiff = Math.abs(angle2 - angle1);
      const smoothness = 1 - Math.min(1, angleDiff / Math.PI);
      
      smoothnessScore += smoothness;
      count++;
    }
    
    return count > 0 ? Math.min(1, smoothnessScore / count) : 0.5;
  }

  private calculateMouseVelocityVariance(): number {
    if (this.mouseEvents.length < 2) return 0.5;
    
    const velocities: number[] = [];
    
    for (let i = 1; i < this.mouseEvents.length; i++) {
      const prev = this.mouseEvents[i - 1];
      const curr = this.mouseEvents[i];
      
      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      const dt = Math.max(1, curr.timestamp - prev.timestamp);
      
      const velocity = Math.sqrt(dx * dx + dy * dy) / dt;
      velocities.push(velocity);
    }
    
    if (velocities.length === 0) return 0.5;
    
    const mean = velocities.reduce((a, b) => a + b) / velocities.length;
    const variance =
      velocities.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) /
      velocities.length;
    
    return Math.min(1, Math.sqrt(variance) / 10);
  }

  private calculateCurveRatio(): number {
    if (this.mouseEvents.length < 10) return 0.5;
    
    let curveLength = 0;
    let straightDistance = 0;
    
    for (let i = 1; i < this.mouseEvents.length; i++) {
      const prev = this.mouseEvents[i - 1];
      const curr = this.mouseEvents[i];
      
      const dx = curr.x - prev.x;
      const dy = curr.y - prev.y;
      curveLength += Math.sqrt(dx * dx + dy * dy);
    }
    
    const first = this.mouseEvents[0];
    const last = this.mouseEvents[this.mouseEvents.length - 1];
    const dx = last.x - first.x;
    const dy = last.y - first.y;
    straightDistance = Math.sqrt(dx * dx + dy * dy);
    
    return straightDistance > 0 ? Math.min(1, curveLength / straightDistance / 5) : 0.5;
  }

  private calculateClickIntervalVariance(): number {
    if (this.clickEvents.length < 2) return 0.5;
    
    const intervals: number[] = [];
    
    for (let i = 1; i < this.clickEvents.length; i++) {
      intervals.push(this.clickEvents[i].timestamp - this.clickEvents[i - 1].timestamp);
    }
    
    const mean = intervals.reduce((a, b) => a + b) / intervals.length;
    const variance =
      intervals.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) /
      intervals.length;
    
    return Math.min(1, Math.sqrt(variance) / 1000);
  }

  private calculateClickPressureVariance(): number {
    // Simulated: in real implementation, use Pointer events with pressure
    return this.clickEvents.length > 0 ? 0.5 : 0;
  }

  private calculateDoubleClickFrequency(): number {
    if (this.clickEvents.length < 2) return 0;
    
    let doubleClicks = 0;
    
    for (let i = 1; i < this.clickEvents.length; i++) {
      const interval = this.clickEvents[i].timestamp - this.clickEvents[i - 1].timestamp;
      if (interval < 300) {
        doubleClicks++;
      }
    }
    
    return Math.min(1, doubleClicks / Math.max(1, this.clickEvents.length - 1));
  }

  private calculateKeyPressVariance(): number {
    if (this.keyEvents.length < 2) return 0.5;
    
    const intervals: number[] = [];
    
    for (let i = 1; i < this.keyEvents.length; i++) {
      if (!this.keyEvents[i].isBackspace && !this.keyEvents[i - 1].isBackspace) {
        intervals.push(this.keyEvents[i].timestamp - this.keyEvents[i - 1].timestamp);
      }
    }
    
    if (intervals.length === 0) return 0.5;
    
    const mean = intervals.reduce((a, b) => a + b) / intervals.length;
    const variance =
      intervals.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) /
      intervals.length;
    
    return Math.min(1, Math.sqrt(variance) / 500);
  }

  private calculatePauseBetweenKeys(): number {
    if (this.keyEvents.length < 2) return 0.5;
    
    const pauses: number[] = [];
    
    for (let i = 1; i < this.keyEvents.length; i++) {
      const interval = this.keyEvents[i].timestamp - this.keyEvents[i - 1].timestamp;
      if (interval > 500) {
        pauses.push(interval);
      }
    }
    
    return Math.min(1, pauses.length / Math.max(1, this.keyEvents.length));
  }

  private calculateBackspaceFrequency(): number {
    const backspaceCount = this.keyEvents.filter((e) => e.isBackspace).length;
    return Math.min(1, backspaceCount / Math.max(1, this.keyEvents.length));
  }

  private calculateFocusTimeDistribution(): number {
    if (this.focusTimings.length === 0) return 0.5;
    
    const mean = this.focusTimings.reduce((a, b) => a + b) / this.focusTimings.length;
    const variance =
      this.focusTimings.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) /
      this.focusTimings.length;
    
    return Math.min(1, Math.sqrt(variance) / 5000);
  }

  private calculateScrollPauseFrequency(): number {
    if (this.scrollEvents.length < 2) return 0.5;
    
    const intervals: number[] = [];
    
    for (let i = 1; i < this.scrollEvents.length; i++) {
      intervals.push(this.scrollEvents[i] - this.scrollEvents[i - 1]);
    }
    
    const pauseCount = intervals.filter((i) => i > 1000).length;
    return Math.min(1, pauseCount / intervals.length);
  }

  private calculateResponseLatency(): number {
    if (this.mouseEvents.length === 0) return 0.5;
    
    const elapsed = Date.now() - this.startTime;
    return Math.min(1, elapsed / 60000); // Normalize to 1 minute
  }

  private calculateTaskCompletionVariance(): number {
    return 0.5; // Would be calculated from actual task timing
  }

  private calculateReadingPattern(): number {
    // Simulated based on mouse movement patterns
    return this.calculateMouseSmoothness() * 0.7 + 0.3;
  }

  private calculateAttentionDistraction(): number {
    return this.calculateScrollPauseFrequency();
  }
}
