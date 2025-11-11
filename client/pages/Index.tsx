import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  Accessibility,
  Volume2,
  Smartphone,
  BarChart3,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg text-slate-900">
                AccessCaptcha
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-slate-600 hover:text-slate-900 transition"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-slate-600 hover:text-slate-900 transition"
              >
                How It Works
              </a>
              <Link
                to="/install"
                className="text-slate-600 hover:text-slate-900 transition"
              >
                Install
              </Link>
              <Link to="/install">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Download Extension
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-50 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full border border-blue-200 mb-6">
                <Accessibility className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">
                  Accessibility First
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-tight mb-6">
                CAPTCHAs solved{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  automatically
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                AccessCaptcha is a browser extension that automatically detects
                and solves CAPTCHAs for users with disabilities. No more
                frustration. Just seamless web browsing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/install">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-12 px-8 text-base">
                    <ArrowRight className="w-5 h-5 mr-2" />
                    Download for Chrome
                  </Button>
                </Link>
                <Link to="/demo">
                  <Button
                    variant="outline"
                    className="h-12 px-8 text-base border-slate-300"
                  >
                    View Demo
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-96 sm:h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl blur-3xl" />
              <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-2xl">
                <div className="space-y-4">
                  <div className="h-4 w-20 bg-slate-700 rounded" />
                  <div className="space-y-3">
                    <div className="h-3 w-full bg-slate-700 rounded" />
                    <div className="h-3 w-32 bg-slate-700 rounded" />
                  </div>
                  <div className="pt-6 border-t border-slate-700 mt-6">
                    <div className="flex items-center gap-2 text-sm text-green-400">
                      <CheckCircle2 className="w-5 h-5" />
                      CAPTCHA solved automatically ✓
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Everything you need for seamless CAPTCHA solving
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Instant Detection",
                description:
                  "Automatically detects CAPTCHAs the moment they appear on any website",
              },
              {
                icon: Volume2,
                title: "Audio Support",
                description:
                  "Handles audio CAPTCHAs with advanced speech recognition technology",
              },
              {
                icon: Smartphone,
                title: "All CAPTCHA Types",
                description:
                  "Works with reCAPTCHA v2/v3, hCaptcha, text-based and image CAPTCHAs",
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description:
                  "Processes everything locally on your device. No data sent to external servers",
              },
              {
                icon: Accessibility,
                title: "Accessibility Built-in",
                description:
                  "Designed specifically for users with disabilities to access the web freely",
              },
              {
                icon: BarChart3,
                title: "Smart Learning",
                description:
                  "Improves accuracy over time with continuous model optimization",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 hover:shadow-lg transition"
              >
                <feature.icon className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Simple, automatic, and invisible
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Install",
                description:
                  "Add the extension to your Chrome browser in one click",
              },
              {
                step: "2",
                title: "Detect",
                description:
                  "Extension automatically scans webpages for CAPTCHAs",
              },
              {
                step: "3",
                title: "Solve",
                description: "AI-powered models solve the CAPTCHA instantly",
              },
              {
                step: "4",
                title: "Submit",
                description: "Form is filled and submitted automatically",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white rounded-2xl p-8 border border-slate-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:flex absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-slate-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported CAPTCHAs */}
      <section className="py-20 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Supported CAPTCHA Types
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Works with virtually all CAPTCHA systems
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Classic Text CAPTCHAs",
              "Image Selection CAPTCHAs",
              "Audio CAPTCHAs",
              "reCAPTCHA v2 (Checkbox)",
              "reCAPTCHA v3",
              "hCaptcha",
            ].map((captcha, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200"
              >
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-slate-900 font-medium">{captcha}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to browse freely?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users with disabilities who are reclaiming their
            web accessibility
          </p>
          <Link to="/install">
            <Button className="bg-white text-blue-600 hover:bg-slate-100 h-12 px-8 text-base font-semibold">
              <ArrowRight className="w-5 h-5 mr-2" />
              Get AccessCaptcha Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-white">AccessCaptcha</span>
              </div>
              <p className="text-sm">Making the web accessible for everyone.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#features" className="hover:text-white transition">
                    Features
                  </a>
                </li>
                <li>
                  <Link to="/install" className="hover:text-white transition">
                    Installation
                  </Link>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="hover:text-white transition"
                  >
                    How It Works
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8">
            <p className="text-center text-sm">
              © 2024 AccessCaptcha. All rights reserved. Designed for
              accessibility.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
