/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Home, RotateCw, ExternalLink, Briefcase, RefreshCw, Layers, Shield, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // Key to force-reload the iframe
  const [iframeKey, setIframeKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showHelper, setShowHelper] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const siteUrl = "https://tuchamba.com.mx/";
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Auto-dismiss initial loader after a couple of seconds, or when iframe triggers onLoad
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // Give it a relaxed feel of loading

    // If iframe takes translation longer or gets blocked, show helper after 4 seconds
    const helperTimer = setTimeout(() => {
      setShowHelper(true);
    }, 4500);

    return () => {
      clearTimeout(timer);
      clearTimeout(helperTimer);
    };
  }, [iframeKey]);

  // Restart iframe search key
  const handleReload = () => {
    setIsLoading(true);
    setShowHelper(false);
    setIframeKey((prev) => prev + 1);
  };

  // Reset to root site
  const handleHome = () => {
    setIsLoading(true);
    setShowHelper(false);
    setIframeKey((prev) => prev + 1);
  };

  // Open in new tab
  const handleOpenExternal = () => {
    window.open(siteUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a0f1d] font-sans antialiased select-none">
      {/* Dynamic Background Aura */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-600/10 blur-[120px] pointer-events-none" />

      {/* Main Web View Area */}
      <div className="w-full h-full relative" id="web-container">
        <iframe
          id="tuchamba-frame"
          key={iframeKey}
          ref={iframeRef}
          src={siteUrl}
          className="w-full h-full border-none outline-none relative z-10"
          title="TuChamba"
          onLoad={() => {
            setIsLoading(false);
            setShowHelper(false);
          }}
          allow="geolocation; microphone; camera"
        />
      </div>

      {/* Splash / Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            id="splash-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#070b13] z-50 flex flex-col items-center justify-center p-6"
          >
            <div className="flex flex-col items-center max-w-sm w-full text-center">
              {/* Outer logo animation */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative mb-6"
              >
                {/* Visual back glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-emerald-400 blur-xl opacity-30 rounded-full animate-pulse" />
                
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-emerald-500 p-[2px] shadow-2xl shadow-blue-500/10">
                  <div className="w-full h-full rounded-2xl bg-[#0d1527] flex items-center justify-center">
                    <Briefcase className="w-9 h-9 text-emerald-400 stroke-[1.8]" />
                  </div>
                </div>
              </motion.div>

              {/* Title and Tagline */}
              <motion.h1
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-2xl font-bold tracking-tight text-white mb-2"
              >
                TuChamba
              </motion.h1>
              
              <motion.p
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-sm font-medium text-slate-400 mb-8"
              >
                Conectando oportunidades en México
              </motion.p>

              {/* Sophisticated continuous spinner */}
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full border-2 border-slate-800" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-t-emerald-400 border-r-blue-500 border-b-transparent border-l-transparent"
                />
              </div>

              {/* Non-intrusive action when sandbox delays */}
              <motion.button
                id="btn-direct-access"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                onClick={handleOpenExternal}
                className="mt-12 text-xs text-slate-500 hover:text-emerald-400 transition-colors flex items-center gap-1 bg-slate-900/50 hover:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800"
              >
                Abrir directo en el navegador <ExternalLink className="w-3 h-3" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Embedded Iframe Helper Panel */}
      {/* If the user stays inside and some anti-framing rules on cross-origin prevent loading, */}
      {/* we show a clean floating banner that lets them open in a new browser window */}
      <AnimatePresence>
        {showHelper && !isLoading && (
          <motion.div
            id="helper-banner"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 max-w-md w-[calc(100%-2rem)] bg-[#0d1527]/95 backdrop-blur-md border border-slate-800 shadow-2xl p-4 rounded-xl flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-white">¿Sitio no disponible?</p>
                <p className="text-[11px] text-slate-400">Presiona para abrir de forma directa.</p>
              </div>
            </div>
            <button
              id="btn-helper-open"
              onClick={handleOpenExternal}
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              Abrir Sitio <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Elegant, Micro Floating Browser Pill Bar */}
      {/* Auto-fades to high transparency when cursor is not near to keep viewport completely "sin elementos adicionales" */}
      <motion.div
        id="browser-controls"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{ opacity: isHovered ? 1 : 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 py-2.5 px-4 bg-[#0d1527]/80 hover:bg-[#0d1527]/95 backdrop-blur-md border border-slate-800/80 shadow-2xl rounded-full flex items-center gap-4 transition-all duration-300"
      >
        {/* Brand indicator */}
        <div className="flex items-center gap-2 pr-3 border-r border-slate-800">
          <Briefcase className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold tracking-tight text-white">TuChamba</span>
        </div>

        {/* Home button */}
        <button
          id="btn-nav-home"
          onClick={handleHome}
          className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800/50 transition-colors cursor-pointer"
          title="Ir al Inicio"
        >
          <Home className="w-4 h-4" />
        </button>

        {/* Reload button */}
        <button
          id="btn-nav-reload"
          onClick={handleReload}
          className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800/50 transition-colors cursor-pointer"
          title="Recargar página"
        >
          <RotateCw className="w-4 h-4 animate-hover-spin" />
        </button>

        {/* External Link button */}
        <button
          id="btn-nav-external"
          onClick={handleOpenExternal}
          className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 rounded-full transition-all cursor-pointer"
          title="Abrir en pestaña nueva"
        >
          <ExternalLink className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
