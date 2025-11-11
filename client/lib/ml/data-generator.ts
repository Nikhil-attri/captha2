/**
 * Synthetic dataset generator for bot vs human classification
 * Generates 8000 training samples with behavioral features
 */

export interface BehaviorSample {
  // Mouse/pointer behavior
  mouseMovementSmoothness: number; // 0-1, higher = more human-like
  mouseVelocityVariance: number; // 0-1, higher = more human-like
  curveRatio: number; // 0-1, how curved the mouse path is
  
  // Click behavior
  clickIntervalVariance: number; // 0-1, human has variance
  clickPressureVariance: number; // 0-1, pressure variation
  doubleClickFrequency: number; // 0-1
  
  // Typing behavior
  keyPressVariance: number; // 0-1, human has inconsistent typing speed
  pauseBetweenKeys: number; // 0-1, human pauses between thinking
  backspaceFrequency: number; // 0-1, humans make mistakes
  
  // Form interaction
  focusTimeDistribution: number; // 0-1, how naturally distributed is focus time
  scrollPauseFrequency: number; // 0-1, human scrolls and pauses
  
  // Timing behavior
  responseLatency: number; // 0-1, reaction time delay
  taskCompletionVariance: number; // 0-1, how varied is completion time
  
  // Eye tracking (simulated from behavior)
  readingPattern: number; // 0-1, human reading pattern vs linear
  attentionDistraction: number; // 0-1, frequency of attention shifts
  
  // Label
  isBot: boolean;
}

/**
 * Generate a single human behavior sample
 */
function generateHumanSample(): BehaviorSample {
  return {
    mouseMovementSmoothness: 0.6 + Math.random() * 0.3, // 0.6-0.9
    mouseVelocityVariance: 0.5 + Math.random() * 0.4, // 0.5-0.9
    curveRatio: 0.4 + Math.random() * 0.4, // 0.4-0.8
    
    clickIntervalVariance: 0.6 + Math.random() * 0.3, // 0.6-0.9
    clickPressureVariance: 0.5 + Math.random() * 0.3, // 0.5-0.8
    doubleClickFrequency: 0.1 + Math.random() * 0.1, // 0.1-0.2
    
    keyPressVariance: 0.5 + Math.random() * 0.3, // 0.5-0.8
    pauseBetweenKeys: 0.3 + Math.random() * 0.3, // 0.3-0.6
    backspaceFrequency: 0.05 + Math.random() * 0.05, // 0.05-0.1
    
    focusTimeDistribution: 0.6 + Math.random() * 0.3, // 0.6-0.9
    scrollPauseFrequency: 0.5 + Math.random() * 0.3, // 0.5-0.8
    
    responseLatency: 0.2 + Math.random() * 0.3, // 0.2-0.5 seconds simulated
    taskCompletionVariance: 0.4 + Math.random() * 0.4, // 0.4-0.8
    
    readingPattern: 0.6 + Math.random() * 0.3, // 0.6-0.9
    attentionDistraction: 0.3 + Math.random() * 0.3, // 0.3-0.6
    
    isBot: false,
  };
}

/**
 * Generate a single bot behavior sample
 */
function generateBotSample(): BehaviorSample {
  return {
    mouseMovementSmoothness: 0.15 + Math.random() * 0.15, // 0.15-0.3 (very smooth/artificial)
    mouseVelocityVariance: 0.05 + Math.random() * 0.1, // 0.05-0.15 (almost constant velocity)
    curveRatio: 0.05 + Math.random() * 0.1, // 0.05-0.15 (straight lines)
    
    clickIntervalVariance: 0.05 + Math.random() * 0.1, // 0.05-0.15 (very consistent)
    clickPressureVariance: 0.02 + Math.random() * 0.05, // 0.02-0.07 (no variance)
    doubleClickFrequency: 0 + Math.random() * 0.02, // 0-0.02 (rarely)
    
    keyPressVariance: 0.05 + Math.random() * 0.1, // 0.05-0.15 (consistent typing)
    pauseBetweenKeys: 0.01 + Math.random() * 0.05, // 0.01-0.06 (minimal pauses)
    backspaceFrequency: 0 + Math.random() * 0.01, // 0-0.01 (no mistakes)
    
    focusTimeDistribution: 0.1 + Math.random() * 0.15, // 0.1-0.25 (unnatural focus)
    scrollPauseFrequency: 0.05 + Math.random() * 0.1, // 0.05-0.15 (linear scrolling)
    
    responseLatency: 0.01 + Math.random() * 0.05, // 0.01-0.06 (instant response)
    taskCompletionVariance: 0.05 + Math.random() * 0.1, // 0.05-0.15 (very consistent)
    
    readingPattern: 0.1 + Math.random() * 0.15, // 0.1-0.25 (linear pattern)
    attentionDistraction: 0.02 + Math.random() * 0.05, // 0.02-0.07 (no distraction)
    
    isBot: true,
  };
}

/**
 * Generate a dataset with balanced bot and human samples
 * @param totalSamples Total number of samples to generate (should be even)
 * @returns Array of behavior samples
 */
export function generateDataset(totalSamples: number = 8000): BehaviorSample[] {
  const samples: BehaviorSample[] = [];
  const halfSize = Math.floor(totalSamples / 2);
  
  // Generate human samples
  for (let i = 0; i < halfSize; i++) {
    samples.push(generateHumanSample());
  }
  
  // Generate bot samples
  for (let i = 0; i < halfSize; i++) {
    samples.push(generateBotSample());
  }
  
  // Shuffle the dataset
  for (let i = samples.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [samples[i], samples[j]] = [samples[j], samples[i]];
  }
  
  return samples;
}

/**
 * Convert behavior samples to arrays suitable for TensorFlow
 */
export function prepareTensorData(samples: BehaviorSample[]): {
  features: number[][];
  labels: number[];
} {
  const features: number[][] = [];
  const labels: number[] = [];
  
  for (const sample of samples) {
    features.push([
      sample.mouseMovementSmoothness,
      sample.mouseVelocityVariance,
      sample.curveRatio,
      sample.clickIntervalVariance,
      sample.clickPressureVariance,
      sample.doubleClickFrequency,
      sample.keyPressVariance,
      sample.pauseBetweenKeys,
      sample.backspaceFrequency,
      sample.focusTimeDistribution,
      sample.scrollPauseFrequency,
      sample.responseLatency,
      sample.taskCompletionVariance,
      sample.readingPattern,
      sample.attentionDistraction,
    ]);
    labels.push(sample.isBot ? 1 : 0);
  }
  
  return { features, labels };
}
