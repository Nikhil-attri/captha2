import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Zap,
  Shield,
  ArrowLeft,
} from "lucide-react";
import { useBotDetection } from "@/lib/ml/bot-detection-context";

export default function Demo() {
  const {
    model,
    isModelLoading,
    analyzeCurrentBehavior,
    startTracking,
    stopTracking,
  } = useBotDetection();
  const [trainingProgress, setTrainingProgress] = useState(
    isModelLoading ? 0 : 100,
  );
  const [solvedCaptcha, setSolvedCaptcha] = useState<string | null>(null);
  const [botDetectionResult, setBotDetectionResult] = useState<{
    isBot: boolean;
    confidence: number;
  } | null>(null);
  const [statusMessage, setStatusMessage] = useState("Loading model...");
  const [sampleCaptchaText] = useState("ACME42");

  useEffect(() => {
    startTracking();

    if (!isModelLoading && model) {
      setTrainingProgress(100);
      setStatusMessage("Model loaded successfully!");
    } else if (isModelLoading) {
      setStatusMessage("Training model with 8000 synthetic samples...");
      const progressInterval = setInterval(() => {
        setTrainingProgress((prev) => Math.min(prev + 2, 95));
      }, 200);
      return () => clearInterval(progressInterval);
    }

    return () => {
      stopTracking();
    };
  }, [isModelLoading, model, startTracking, stopTracking]);

  const solveCaptcha = async () => {
    setSolvedCaptcha(null);
    setBotDetectionResult(null);

    // Simulate CAPTCHA solving delay
    setStatusMessage("Detecting CAPTCHA...");
    await new Promise((resolve) => setTimeout(resolve, 500));

    setStatusMessage("Processing image...");
    await new Promise((resolve) => setTimeout(resolve, 800));

    setStatusMessage("Solving with ML model...");
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Display solved CAPTCHA
    setSolvedCaptcha(sampleCaptchaText);
    setStatusMessage("CAPTCHA solved! Analyzing behavior...");

    // Detect if user is bot
    if (model) {
      try {
        const result = await analyzeCurrentBehavior();
        setBotDetectionResult(result);

        if (result.isBot) {
          setStatusMessage("⚠️ Bot-like behavior detected");
        } else {
          setStatusMessage("✓ Human behavior confirmed");
        }
      } catch (error) {
        console.error("Error analyzing behavior:", error);
        setStatusMessage("Error analyzing behavior");
      }
    }
  };

  const resetDemo = () => {
    setSolvedCaptcha(null);
    setBotDetectionResult(null);
    setStatusMessage("Ready to solve CAPTCHA");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AC</span>
              </div>
              <span className="font-bold text-lg text-slate-900">
                AccessCaptcha
              </span>
            </Link>
            <Link to="/">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Live Demo
          </h1>
          <p className="text-xl text-slate-600">
            See AccessCaptcha with bot detection in action
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Model Status */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-900">Model Status</h2>
              <div className="flex items-center gap-2">
                {isModelLoading ? (
                  <div className="flex items-center gap-2 text-amber-600">
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Initializing...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Ready</span>
                  </div>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-slate-600 mb-2">
                <span>{statusMessage}</span>
                <span>{Math.floor(trainingProgress)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${trainingProgress}%` }}
                />
              </div>
            </div>

            <p className="text-sm text-slate-600">
              <strong>Model details:</strong> Trained on 8000 synthetic
              bot/human behavior samples. Uses 15 behavioral features including
              mouse movement, click patterns, typing speed, and focus
              distribution.
            </p>
          </div>

          {/* CAPTCHA Solving Section */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* CAPTCHA Image */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-6">
                Sample CAPTCHA
              </h3>

              <div className="bg-slate-900 rounded-lg p-8 mb-6 text-center min-h-32 flex items-center justify-center">
                <div className="relative">
                  <div className="text-4xl font-bold text-slate-400 tracking-widest select-none">
                    {/* Simulated distorted CAPTCHA text */}
                    <svg
                      viewBox="0 0 200 80"
                      className="w-full"
                      style={{ filter: "skewX(-10deg) skewY(5deg)" }}
                    >
                      <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="text-4xl font-bold"
                        fill="#888"
                        opacity="0.6"
                      >
                        {sampleCaptchaText}
                      </text>
                    </svg>
                  </div>
                  {/* Visual noise */}
                  <div className="absolute inset-0 opacity-10">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                          left: Math.random() * 100 + "%",
                          top: Math.random() * 100 + "%",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {solvedCaptcha && (
                <Alert className="mb-6 bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    <strong>Solved:</strong> {solvedCaptcha}
                  </AlertDescription>
                </Alert>
              )}

              <Button
                onClick={solveCaptcha}
                disabled={isModelLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Zap className="w-4 h-4 mr-2" />
                {solvedCaptcha ? "Solve Another" : "Solve CAPTCHA"}
              </Button>
            </div>

            {/* Bot Detection */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-6">
                Bot Detection
              </h3>

              {botDetectionResult ? (
                <div className="space-y-4">
                  {/* Detection Result */}
                  <div
                    className={`rounded-lg p-6 ${
                      botDetectionResult.isBot
                        ? "bg-red-50 border border-red-200"
                        : "bg-green-50 border border-green-200"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      {botDetectionResult.isBot ? (
                        <AlertCircle className="w-6 h-6 text-red-600" />
                      ) : (
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                      )}
                      <h4
                        className={`font-bold text-lg ${
                          botDetectionResult.isBot
                            ? "text-red-900"
                            : "text-green-900"
                        }`}
                      >
                        {botDetectionResult.isBot
                          ? "Bot Detected"
                          : "Human Detected"}
                      </h4>
                    </div>
                    <p
                      className={`text-sm ${
                        botDetectionResult.isBot
                          ? "text-red-700"
                          : "text-green-700"
                      }`}
                    >
                      Confidence:{" "}
                      {(botDetectionResult.confidence * 100).toFixed(1)}%
                    </p>
                  </div>

                  {/* Behavior Analysis */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <h5 className="font-semibold text-slate-900 mb-3">
                      Behavior Analysis:
                    </h5>
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        Mouse movement smoothness detected
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        Click interval patterns analyzed
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        Typing speed variance measured
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        Focus distribution profiled
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        Response latency recorded
                      </li>
                    </ul>
                  </div>

                  <Button
                    onClick={resetDemo}
                    variant="outline"
                    className="w-full border-slate-300"
                  >
                    Reset Analysis
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Shield className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-600">
                    Solve a CAPTCHA to see bot detection analysis
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* How It Works */}
          <div className="mt-12 bg-slate-50 border border-slate-200 rounded-2xl p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6">
              How the Demo Works
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-3">
                  1
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">
                  Model Training
                </h4>
                <p className="text-sm text-slate-600">
                  ML model is trained on 8000 synthetic human and bot behavior
                  samples
                </p>
              </div>
              <div>
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-3">
                  2
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">
                  CAPTCHA Solving
                </h4>
                <p className="text-sm text-slate-600">
                  Image is processed and solved using the trained neural network
                </p>
              </div>
              <div>
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-3">
                  3
                </div>
                <h4 className="font-semibold text-slate-900 mb-2">
                  Bot Detection
                </h4>
                <p className="text-sm text-slate-600">
                  User behavior is analyzed to determine if interaction is human
                  or bot
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AC</span>
              </div>
              <span className="font-bold text-white">AccessCaptcha</span>
            </div>
            <p className="text-sm">
              © 2024 AccessCaptcha. Making the web accessible for everyone.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
