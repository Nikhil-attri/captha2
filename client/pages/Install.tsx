import {
  Download,
  CheckCircle2,
  Settings,
  AlertCircle,
  Chrome,
  FileJson,
  FileCode,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Install() {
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
            <div className="hidden md:flex items-center gap-8">
              <Link
                to="/"
                className="text-slate-600 hover:text-slate-900 transition"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Get Started in 3 Steps
          </h1>
          <p className="text-xl text-slate-600">
            Install AccessCaptcha and start browsing freely
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Installation Steps */}
          <div className="space-y-8 mb-16">
            {/* Step 1 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    1
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Download className="w-6 h-6 text-blue-600" />
                    Download from Chrome Web Store
                  </h2>
                  <p className="text-slate-600 mb-4">
                    Click the button below to go to the Chrome Web Store and add
                    AccessCaptcha to your browser.
                  </p>
                  <Button
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    onClick={() => {
                      // In a real app, this would link to the Chrome Web Store
                      alert(
                        "Open Chrome Web Store: https://chrome.google.com/webstore/detail/accesscaptcha\n\nIn production, this button would redirect to the Chrome Web Store listing.",
                      );
                    }}
                  >
                    <Chrome className="w-5 h-5 mr-2" />
                    Add to Chrome
                  </Button>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    2
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Settings className="w-6 h-6 text-purple-600" />
                    Configure Your Settings
                  </h2>
                  <p className="text-slate-600 mb-4">
                    After installation, click the AccessCaptcha icon in your
                    toolbar to open the settings popup. You can customize:
                  </p>
                  <ul className="space-y-2 text-slate-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      Auto-submit forms after solving
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      Enable/disable audio CAPTCHA solving
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      Set processing timeout preferences
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    3
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Users className="w-6 h-6 text-indigo-600" />
                    Start Browsing Freely
                  </h2>
                  <p className="text-slate-600 mb-4">
                    That's it! AccessCaptcha will now automatically detect and
                    solve CAPTCHAs on any website you visit. You'll see a
                    notification when a CAPTCHA is solved.
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-900">
                      ✓ No configuration needed • ✓ Runs automatically • ✓ Works
                      on all major websites
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* System Requirements */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                System Requirements
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  Chrome/Chromium browser (v90+)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  Modern hardware (no special requirements)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  5MB free disk space
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  Works offline for most CAPTCHAs
                </li>
              </ul>
            </div>

            {/* Privacy & Security */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Privacy & Security
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  No data collection
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  Local processing only
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  Open source code
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  No tracking or analytics
                </li>
              </ul>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Does AccessCaptcha work offline?",
                  a: "Yes! The ML models are embedded locally, so AccessCaptcha works without internet for most CAPTCHA types. Some modern CAPTCHAs may require connectivity.",
                },
                {
                  q: "Is my data safe?",
                  a: "Absolutely. AccessCaptcha processes everything locally on your device. No images, audio, or personal data is sent to any server.",
                },
                {
                  q: "Which websites does it work on?",
                  a: "AccessCaptcha works on any website that uses CAPTCHAs. This includes sites using reCAPTCHA, hCaptcha, and classic text-based CAPTCHAs.",
                },
                {
                  q: "How accurate is the solving?",
                  a: "AccessCaptcha's AI models are trained on thousands of CAPTCHA examples. Success rates are typically 85-95% depending on CAPTCHA complexity.",
                },
                {
                  q: "Can I report a bug or suggest features?",
                  a: "Yes! Visit our GitHub repository to report issues, suggest features, or contribute to the project.",
                },
                {
                  q: "Is there a cost?",
                  a: "AccessCaptcha is completely free and open source. There are no hidden costs or premium versions.",
                },
              ].map((item, idx) => (
                <details
                  key={idx}
                  className="group bg-white border border-slate-200 rounded-lg p-6 cursor-pointer hover:border-slate-300 transition"
                >
                  <summary className="flex items-center justify-between font-semibold text-slate-900">
                    <span>{item.q}</span>
                    <span className="text-slate-400 group-open:rotate-180 transition">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-4 text-slate-600 leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Important Note */}
          <Alert className="mt-16 bg-amber-50 border-amber-200">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-800">
              <strong>Note for Accessibility:</strong> While AccessCaptcha is
              designed to assist users with disabilities, always ensure you're
              using it in compliance with website terms of service. The official
              audio CAPTCHA accessibility path (provided by most services) is
              always recommended as a primary solution.
            </AlertDescription>
          </Alert>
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
