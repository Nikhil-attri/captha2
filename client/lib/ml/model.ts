/**
 * TensorFlow.js model for bot vs human classification
 * Trains on synthetic behavioral data
 */

import * as tf from '@tensorflow/tfjs';
import { generateDataset, prepareTensorData } from './data-generator';

const INPUT_SIZE = 15; // Number of behavioral features
const MODEL_NAME = 'bot-human-detector';

/**
 * Create a neural network model for bot detection
 */
function createModel(): tf.Sequential {
  return tf.sequential({
    layers: [
      // Input layer
      tf.layers.dense({
        inputShape: [INPUT_SIZE],
        units: 32,
        activation: 'relu',
        kernelRegularizer: tf.regularizers.l2({ l2: 0.001 }),
      }),
      tf.layers.dropout({ rate: 0.3 }),
      
      // Hidden layers
      tf.layers.dense({
        units: 16,
        activation: 'relu',
        kernelRegularizer: tf.regularizers.l2({ l2: 0.001 }),
      }),
      tf.layers.dropout({ rate: 0.3 }),
      
      tf.layers.dense({
        units: 8,
        activation: 'relu',
      }),
      
      // Output layer (binary classification)
      tf.layers.dense({
        units: 1,
        activation: 'sigmoid',
      }),
    ],
  });
}

/**
 * Normalize features to 0-1 range
 */
function normalizeFeatures(features: number[][]): {
  normalized: number[][];
  min: number[];
  max: number[];
} {
  const normalized = features.map(f => [...f]);
  const min = Array(INPUT_SIZE).fill(Infinity);
  const max = Array(INPUT_SIZE).fill(-Infinity);
  
  // Find min and max for each feature
  for (const feature of normalized) {
    for (let i = 0; i < INPUT_SIZE; i++) {
      min[i] = Math.min(min[i], feature[i]);
      max[i] = Math.max(max[i], feature[i]);
    }
  }
  
  // Normalize each feature
  for (let i = 0; i < normalized.length; i++) {
    for (let j = 0; j < INPUT_SIZE; j++) {
      const range = max[j] - min[j];
      normalized[i][j] = range === 0 ? 0.5 : (normalized[i][j] - min[j]) / range;
    }
  }
  
  return { normalized, min, max };
}

/**
 * Train the model with synthetic data
 */
export async function trainModel(
  datasetSize: number = 8000,
  epochs: number = 50,
  batchSize: number = 32
): Promise<tf.Sequential> {
  console.log('Generating synthetic dataset...');
  const dataset = generateDataset(datasetSize);
  const { features, labels } = prepareTensorData(dataset);
  
  console.log('Normalizing features...');
  const { normalized } = normalizeFeatures(features);
  
  console.log('Creating model...');
  const model = createModel();
  
  console.log('Compiling model...');
  model.compile({
    optimizer: tf.train.adam(0.001),
    loss: 'binaryCrossentropy',
    metrics: ['accuracy'],
  });
  
  console.log('Training model...');
  const xs = tf.tensor2d(normalized);
  const ys = tf.tensor2d(labels, [labels.length, 1]);
  
  try {
    await model.fit(xs, ys, {
      epochs,
      batchSize,
      validationSplit: 0.2,
      shuffle: true,
      verbose: 1,
    });
    
    console.log('Model training complete!');
    return model;
  } finally {
    // Clean up tensors
    xs.dispose();
    ys.dispose();
  }
}

/**
 * Save trained model to browser storage
 */
export async function saveModel(model: tf.Sequential): Promise<void> {
  await model.save(`indexeddb://${MODEL_NAME}`);
  console.log('Model saved to IndexedDB');
}

/**
 * Load model from browser storage
 */
export async function loadModel(): Promise<tf.Sequential | null> {
  try {
    const model = (await tf.loadLayersModel(
      `indexeddb://${MODEL_NAME}`
    )) as tf.Sequential;
    console.log('Model loaded from IndexedDB');
    return model;
  } catch (error) {
    console.log('No saved model found, training new one');
    return null;
  }
}

/**
 * Predict if given behaviors indicate a bot (returns 0-1 confidence)
 * @param model The trained model
 * @param features Raw behavior features
 * @param normalizationParams Min/max values from training
 * @returns Confidence score 0-1 (closer to 1 = more likely bot)
 */
export function predictBot(
  model: tf.Sequential,
  features: number[],
  normalizationParams?: { min: number[]; max: number[] }
): number {
  return tf.tidy(() => {
    // Normalize input features
    let normalized = features;
    if (normalizationParams) {
      normalized = features.map((f, i) => {
        const range =
          normalizationParams.max[i] - normalizationParams.min[i];
        return range === 0
          ? 0.5
          : (f - normalizationParams.min[i]) / range;
      });
    }
    
    // Make prediction
    const input = tf.tensor2d([normalized]);
    const prediction = model.predict(input) as tf.Tensor;
    const result = prediction.dataSync()[0];
    
    return Math.min(1, Math.max(0, result)); // Clamp to 0-1
  });
}

/**
 * Get classification result (bot or human)
 */
export function classifyBehavior(
  model: tf.Sequential,
  features: number[],
  threshold: number = 0.5,
  normalizationParams?: { min: number[]; max: number[] }
): { isBot: boolean; confidence: number } {
  const confidence = predictBot(model, features, normalizationParams);
  return {
    isBot: confidence > threshold,
    confidence,
  };
}
