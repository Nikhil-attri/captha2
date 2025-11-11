import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import * as tf from "@tensorflow/tfjs";
import { BehaviorTracker } from "./behavior-tracker";
import { loadModel, saveModel, trainModel, classifyBehavior } from "./model";

interface BotDetectionContextType {
  model: tf.Sequential | null;
  isModelLoading: boolean;
  botDetectionResult: { isBot: boolean; confidence: number } | null;
  analyzeCurrentBehavior: () => Promise<{ isBot: boolean; confidence: number }>;
  startTracking: () => void;
  stopTracking: () => void;
}

const BotDetectionContext = createContext<BotDetectionContextType | undefined>(
  undefined,
);

export function BotDetectionProvider({ children }: { children: ReactNode }) {
  const [model, setModel] = useState<tf.Sequential | null>(null);
  const [isModelLoading, setIsModelLoading] = useState(true);
  const [botDetectionResult, setBotDetectionResult] = useState<{
    isBot: boolean;
    confidence: number;
  } | null>(null);
  const [tracker] = useState(() => new BehaviorTracker());

  // Initialize model on mount
  useEffect(() => {
    initializeModel();
  }, []);

  const initializeModel = async () => {
    try {
      let trainedModel = await loadModel();

      if (!trainedModel) {
        console.log("Training new model...");
        trainedModel = await trainModel(8000, 50, 32);
        await saveModel(trainedModel);
      }

      setModel(trainedModel);
      setIsModelLoading(false);
    } catch (error) {
      console.error("Error initializing bot detection model:", error);
      setIsModelLoading(false);
    }
  };

  const analyzeCurrentBehavior = async () => {
    if (!model) {
      throw new Error("Model not initialized");
    }

    const features = tracker.extractFeatures();
    const result = classifyBehavior(model, features, 0.5);
    setBotDetectionResult(result);
    return result;
  };

  const startTracking = () => {
    tracker.startTracking();
  };

  const stopTracking = () => {
    tracker.stopTracking();
  };

  return (
    <BotDetectionContext.Provider
      value={{
        model,
        isModelLoading,
        botDetectionResult,
        analyzeCurrentBehavior,
        startTracking,
        stopTracking,
      }}
    >
      {children}
    </BotDetectionContext.Provider>
  );
}

export function useBotDetection() {
  const context = useContext(BotDetectionContext);
  if (context === undefined) {
    throw new Error("useBotDetection must be used within BotDetectionProvider");
  }
  return context;
}
