"use client";

import { Shield, Radio, Users, Bell, MapPin, Brain, Activity, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-950/20 via-[#0a0b10] to-[#040508]">
      
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0a0b10]/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-500 to-rose-600 flex items-center justify-center shadow-lg shadow-rose-500/20">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              AEGIS SHIELD
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-400 font-medium">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#monitoring" className="hover:text-white transition-colors">Live Monitoring</a>
            <a href="#ai" className="hover:text-white transition-colors">AI Intelligence</a>
            <a href="#docs" className="hover:text-white transition-colors">Docs</a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="px-4 py-1.5 rounded-lg border border-white/10 text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/5 transition-all">
              Sign In
            </button>
            <button className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white shadow-lg shadow-rose-500/20 transition-all">
              Launch Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rose-500/30 bg-rose-500/5 text-rose-400 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
              Live Safety Network Active
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Next-Gen AI <br />
              <span className="bg-gradient-to-r from-rose-500 via-rose-400 to-purple-500 bg-clip-text text-transparent">
                Women Safety
              </span> <br />
              Monitoring System
            </h1>

            <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
              Empowering women with autonomous threat detection, real-time location telemetry, 
              live audio analysis, and instantaneous SOS routing to local dispatch units and guardians.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-sm font-semibold text-white shadow-xl shadow-rose-500/10 flex items-center justify-center gap-2 transition-all">
                Access Safety Console
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 text-sm font-semibold text-gray-300 hover:text-white transition-all">
                View Developer Docs
              </button>
            </div>

            {/* Micro Metrics Banner */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/5">
              <div>
                <div className="text-2xl font-bold text-white">0.8s</div>
                <div className="text-xs text-gray-500 mt-1">Average Dispatch Response</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">99.9%</div>
                <div className="text-xs text-gray-500 mt-1">Telemetry Uptime</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-xs text-gray-500 mt-1">End-to-End Encryption</div>
              </div>
            </div>
          </div>

          {/* Hero Visual Block */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            
            {/* Pulsing Backing Radar Graphic */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[320px] h-[320px] rounded-full border border-rose-500/20 animate-ping absolute opacity-25" />
              <div className="w-[240px] h-[240px] rounded-full border border-purple-500/25 animate-pulse-slow absolute" />
            </div>

            {/* Safe Status HUD Card */}
            <div className="relative w-full max-w-[380px] p-6 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl shadow-2xl">
              
              {/* Header Status */}
              <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-gray-300 tracking-wider">SECURE TELEMETRY</span>
                </div>
                <span className="text-[10px] text-gray-500 font-mono">ID: 8092-WS</span>
              </div>

              {/* Center Radar & Coordinates */}
              <div className="flex flex-col items-center justify-center py-6 gap-3">
                <div className="w-20 h-20 rounded-full border-2 border-rose-500/40 flex items-center justify-center relative">
                  <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center">
                    <Radio className="w-8 h-8 text-rose-500 animate-pulse" />
                  </div>
                  {/* Rotating scanner effect */}
                  <div className="absolute inset-0 border-t-2 border-rose-500 rounded-full animate-spin duration-3000" />
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold text-white">Live Tracking Active</div>
                  <div className="text-xs text-gray-400 mt-0.5">LAT 37.7749, LON -122.4194</div>
                </div>
              </div>

              {/* Bottom Telemetry Details */}
              <div className="space-y-3 mt-4">
                <div className="flex justify-between text-xs py-2 px-3 rounded-lg bg-white/5">
                  <span className="text-gray-400">Connection Status</span>
                  <span className="font-semibold text-emerald-400 flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5" /> WebSocket Connected
                  </span>
                </div>
                <div className="flex justify-between text-xs py-2 px-3 rounded-lg bg-white/5">
                  <span className="text-gray-400">AI Threat Assessor</span>
                  <span className="font-semibold text-white">Normal (Level 0)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Grid Section */}
        <section id="features" className="mt-32 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-white">Core Safety Ecosystem</h2>
            <p className="text-gray-400">
              Our safety framework integrates local systems and machine learning to build an intelligent, multi-layered protective net.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Real-time Telemetry */}
            <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/20 hover:bg-slate-900/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <MapPin className="w-5 h-5 text-rose-500" />
              </div>
              <h3 className="font-semibold text-white mb-2">Live Location Routing</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Continuous high-frequency tracking that updates guardians and emergency dispatchers with absolute minimum latency.
              </p>
            </div>

            {/* Card 2: AI Voice & Pattern Analysis */}
            <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/20 hover:bg-slate-900/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Brain className="w-5 h-5 text-purple-500" />
              </div>
              <h3 className="font-semibold text-white mb-2">AI Distress Processing</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Monitors sound patterns, distress keywords, and irregular movements to predict threats even before a manual SOS is triggered.
              </p>
            </div>

            {/* Card 3: Realtime Websockets */}
            <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/20 hover:bg-slate-900/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Radio className="w-5 h-5 text-blue-500" />
              </div>
              <h3 className="font-semibold text-white mb-2">Bi-Directional Socket</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Powered by Socket.IO, enabling real-time streaming, chat rooms, and broadcast alerts inside regional geofences.
              </p>
            </div>

            {/* Card 4: Guardian Network */}
            <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/20 hover:bg-slate-900/30 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Users className="w-5 h-5 text-emerald-500" />
              </div>
              <h3 className="font-semibold text-white mb-2">Guardian Circle</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Connect your trusted contacts and emergency response units, sending multi-channel alerts (SMS, push, voice) instantly.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 mt-24 text-center text-xs text-gray-600 bg-[#06070a]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-rose-500" />
            <span>© 2026 Aegis Shield. Production-Ready Safety Framework.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Security Audit</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
