/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Settings, Cpu, Smartphone, Globe, RefreshCcw, Landmark, Layers } from 'lucide-react';
import { playClickFeedback } from '../utils/audio';

export default function Hero3DVideo() {
  const [isUnified, setIsUnified] = useState(false);

  // Auto transition to show the unification loop
  useEffect(() => {
    const timer = setInterval(() => {
      setIsUnified(prev => !prev);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const blocks = [
    { name: 'CRM', icon: Settings, xDefault: -120, yDefault: -90, xUnified: -40, yUnified: -30, color: 'bg-white text-slate-900 border-white/20' },
    { name: 'IA', icon: Cpu, xDefault: 120, yDefault: -100, xUnified: 40, yUnified: -30, color: 'bg-[#3B82F6] text-white border-blue-400/30 shadow-[0_0_20px_rgba(59,130,246,0.3)]' },
    { name: 'Aplicativos', icon: Smartphone, xDefault: -140, yDefault: 30, xUnified: -50, yUnified: 10, color: 'bg-slate-900/90 text-white border-white/10' },
    { name: 'Sites', icon: Globe, xDefault: 140, yDefault: 40, xUnified: 50, yUnified: 10, color: 'bg-slate-950/85 text-[#5DA9FF] border-[#5DA9FF]/25' },
    { name: 'Automação', icon: RefreshCcw, xDefault: -80, yDefault: 120, xUnified: -20, yUnified: 50, color: 'bg-slate-900 text-slate-300 border-white/10' },
    { name: 'Gestão Comercial', icon: Landmark, xDefault: 80, yDefault: 130, xUnified: 20, yUnified: 50, color: 'bg-gradient-to-br from-[#1E3A8A] to-[#080B14] text-white border-blue-500/20' },
  ];

  return (
    <div className="relative w-full aspect-square max-w-[450px] mx-auto flex items-center justify-center p-6 bg-slate-950/40 rounded-3xl border border-white/5 shadow-2xl overflow-hidden group">
      {/* Background deep galaxy blue gradient aura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(93,169,255,0.06)_0%,transparent_70%)] pointer-events-none" />
      
      {/* Orbital layout lines drawn in SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 450 450">
        <defs>
          <linearGradient id="glow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5DA9FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.2" />
          </linearGradient>
          <filter id="blur-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Dynamic connection lines linking to center */}
        {blocks.map((b, idx) => {
          const currentX = isUnified ? 225 + b.xUnified : 225 + b.xDefault;
          const currentY = isUnified ? 225 + b.yUnified : 225 + b.yDefault;
          return (
            <g key={idx}>
              <motion.line
                x1="225"
                y1="225"
                x2={currentX}
                y2={currentY}
                stroke="url(#glow-grad)"
                strokeWidth={isUnified ? "2" : "1"}
                strokeDasharray={isUnified ? "none" : "5, 5"}
                animate={{
                  strokeDashoffset: isUnified ? [0, -20] : 0,
                  opacity: isUnified ? 0.9 : 0.4
                }}
                transition={{
                  strokeDashoffset: { repeat: Infinity, duration: 2, ease: "linear" },
                  duration: 0.8
                }}
                filter="url(#blur-glow)"
              />
              {/* Energy pulse balls traveling on the wires */}
              <motion.circle
                cx={currentX}
                cy={currentY}
                r="4"
                fill="#5DA9FF"
                animate={{
                  cx: [currentX, 225],
                  cy: [currentY, 225],
                  opacity: [1, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + idx * 0.5,
                  ease: "easeInOut"
                }}
              />
            </g>
          );
        })}

        {/* Deep operating system shell rings */}
        <motion.circle
          cx="225"
          cy="225"
          r={isUnified ? "80" : "130"}
          stroke="rgba(93, 169, 255, 0.15)"
          strokeWidth="1.5"
          fill="none"
          animate={{
            r: isUnified ? 80 : 130,
            opacity: isUnified ? 0.8 : 0.3
          }}
          transition={{ duration: 0.8 }}
        />
      </svg>

      {/* Central enterprise OS module core */}
      <div className="absolute z-20 flex flex-col items-center justify-center">
        <motion.div
          animate={{
            scale: isUnified ? 1.15 : 0.95,
            rotate: isUnified ? 360 : 0,
          }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className={`w-20 h-20 rounded-2xl flex items-center justify-center flex-col relative ${
            isUnified 
              ? 'bg-[#050816] border border-[#5DA9FF]/55 shadow-[0_0_35px_rgba(93,169,255,0.4)]' 
              : 'bg-[#080B14] border border-white/5'
          }`}
        >
          <Layers className={`w-8 h-8 ${isUnified ? 'text-[#F8FAFC]' : 'text-[#E2E8F0]/30'}`} />
          {isUnified && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[8px] font-mono font-bold tracking-widest text-[#5DA9FF] uppercase mt-1">
              F5 OS
            </motion.span>
          )}
        </motion.div>
      </div>

      {/* Floating blocks representing CRM, AI, apps, sites, etc. */}
      {blocks.map((block, idx) => {
        const Icon = block.icon;
        return (
          <motion.div
            key={idx}
            animate={{
              x: isUnified ? block.xUnified : block.xDefault,
              y: isUnified ? block.yUnified : block.yDefault,
              scale: isUnified ? 0.9 : 1,
              rotate: isUnified ? 360 / (idx + 1) : [0, 2, -2, 0][idx % 4]
            }}
            transition={{
              type: 'spring',
              stiffness: 70,
              damping: 18,
              delay: idx * 0.05
            }}
            className={`absolute z-10 p-3 h-14 rounded-xl border flex items-center gap-2.5 cursor-pointer backdrop-blur-md select-none transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(93,169,255,0.2)] ${block.color}`}
          >
            <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4" />
            </div>
            <span className="text-xs font-display font-semibold tracking-wide pr-1 whitespace-nowrap">
              {block.name}
            </span>
          </motion.div>
        );
      })}

      {/* Action Trigger overlay inside Hero Replica screen */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
        <button
          onClick={() => {
            setIsUnified(!isUnified);
            playClickFeedback();
          }}
          className="px-4 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-900 border border-white/10 text-[9px] font-mono tracking-widest text-slate-300 uppercase flex items-center gap-1.5 shadow-lg active:scale-95 transition"
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isUnified ? 'bg-emerald-400' : 'bg-amber-400'}`} />
          {isUnified ? 'UNIFICADO: F5 ACTIVE' : 'DESCONECTADO: CLIQUE PARA UNIFICAR'}
        </button>
      </div>
    </div>
  );
}
