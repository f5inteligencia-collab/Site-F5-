/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Shield, Cpu, Layers } from 'lucide-react';
import { playBootSequence, playAmbientHum, playRadarSweep, playClickFeedback } from '../utils/audio';

interface CommandTerminalProps {
  onComplete: () => void;
}

export default function CommandTerminal({ onComplete }: CommandTerminalProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const loadingSteps = [
    { label: 'Sincronizando Ecossistema Corporativo', desc: 'Mapeando silos e conexões de rede operacionais.' },
    { label: 'Calibrando IA de Atendimento', desc: 'Otimizando agentes de qualificação ativa v24.' },
    { label: 'Alinhando Canais de Decisões', desc: 'Estruturando conexões neurais seguras nos pipelines.' },
    { label: 'Estabilizando Performance Geral', desc: 'Plataforma integrada pronta para ação estratégica.' }
  ];

  const handleStart = () => {
    setHasStarted(true);
    playBootSequence();
    setTimeout(() => {
      playAmbientHum();
    }, 800);
  };

  useEffect(() => {
    if (!hasStarted) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 1000);
          return 100;
        }
        
        // Progression speed
        const increment = Math.floor(Math.random() * 5) + 3;
        const next = Math.min(prev + increment, 100);

        // Update step index
        const stepIndex = Math.min(Math.floor((next / 100) * loadingSteps.length), loadingSteps.length - 1);
        if (stepIndex !== currentStep) {
          setCurrentStep(stepIndex);
          playRadarSweep();
        }

        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [hasStarted, currentStep]);

  return (
    <div id="loading_screen_main" className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-[#050816] text-[#F8FAFC] font-sans overflow-hidden">
      {/* Background cinematic metallic soft curves */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(93,169,255,0.08)_0%,rgba(5,8,22,1)_80%)] pointer-events-none" />
      
      {/* Soft abstract floating light circles */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#3B82F6]/5 rounded-full filter blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#5DA9FF]/5 rounded-full filter blur-[100px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

      <AnimatePresence mode="wait">
        {!hasStarted ? (
          <motion.div
            key="intro-screen"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-2xl px-6 text-center flex flex-col items-center"
          >
            {/* Elegant luxury minimalist icon container */}
            <div className="mb-8 relative flex items-center justify-center">
              {/* Outer soft glowing rings */}
              <div className="absolute w-24 h-24 rounded-full border border-[rgba(255,255,255,0.04)] scale-120 animate-pulse" />
              <div className="absolute w-32 h-32 rounded-full border border-[rgba(93,169,255,0.03)] scale-150 animate-pulse" style={{ animationDelay: '1s' }} />
              
              {/* Glossy centerpiece */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/0 border border-white/15 backdrop-blur-md flex items-center justify-center shadow-2xl">
                <span className="text-2xl font-extrabold font-display tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-[#F8FAFC] to-[#5DA9FF]">F5</span>
              </div>
            </div>

            <h1 className="text-3xl md:text-5xl font-display font-black tracking-tight leading-none text-[#F8FAFC] mb-4">
              F5 COMMAND CENTER
            </h1>
            
            <p className="text-sm md:text-md text-[#E2E8F0]/70 font-sans tracking-wide max-w-lg mx-auto mb-8 leading-relaxed">
              Inicie a experiência de diagnóstico premium guiada por inteligência artificial avançada. Mapeamos gargalos, estruturamos canais e unificamos suas operações em tempo real.
            </p>

            <button
              onClick={handleStart}
              id="init_experience_btn"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#F8FAFC] text-[#050816] font-display font-bold tracking-wider text-xs uppercase overflow-hidden rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(93,169,255,0.3)] hover:scale-105 cursor-pointer"
            >
              INICIAR DIAGNÓSTICO ESTRATÉGICO
              <ArrowRight className="w-4 h-4 text-[#050816] group-hover:translate-x-1.5 transition-transform" />
            </button>

            <div className="mt-8 text-[11px] text-[#E2E8F0]/40 font-mono tracking-widest flex items-center gap-2 uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#5DA9FF]/50" />
              Tecnologia de Alto Valor Comercial
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="loading-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 w-full max-w-xl px-6 flex flex-col items-center text-center"
          >
            {/* Spinning sleek glowing enterprise node representing calculations */}
            <div className="relative mb-12 flex items-center justify-center">
              {/* Pulsing colored glow aura */}
              <div className="absolute w-36 h-36 bg-[#3B82F6]/15 rounded-full filter blur-xl animate-pulse" />
              
              {/* Rotating outer compass rings */}
              <div className="absolute w-24 h-24 rounded-full border border-[#5DA9FF]/20 border-dashed animate-[spin_20s_linear_infinite]" />
              <div className="absolute w-28 h-28 rounded-full border border-white/5 border-dashed animate-[spin_10s_linear_infinite_reverse]" />
              
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-white/5 to-white/0 border border-white/15 backdrop-blur-xl flex items-center justify-center shadow-lg">
                <Layers className="w-6 h-6 text-[#5DA9FF] animate-bounce" />
              </div>
            </div>

            {/* Stepped Text transitions */}
            <div className="space-y-2 mb-8 min-h-[70px]">
              <span className="text-[10px] font-mono tracking-[0.3em] text-[#5DA9FF] uppercase font-bold block">
                Módulo F5 Ativo
              </span>
              <h2 className="text-xl md:text-2xl font-display font-medium text-[#F8FAFC]">
                {loadingSteps[currentStep].label}
              </h2>
              <p className="text-xs text-[#E2E8F0]/50 font-sans tracking-wide">
                {loadingSteps[currentStep].desc}
              </p>
            </div>

            {/* Premium minimalist progress slider */}
            <div className="w-full space-y-3">
              <div className="flex justify-between items-center text-xs font-mono text-[#E2E8F0]/40">
                <span className="uppercase tracking-widest">Calculando Métricas</span>
                <span className="text-[#5DA9FF] font-bold">{progress}%</span>
              </div>
              <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden p-0 relative">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: 'linear' }}
                  className="h-full bg-gradient-to-r from-[#1E3A8A] via-[#3B82F6] to-[#5DA9FF] rounded-full shadow-[0_0_10px_rgba(93,169,255,0.5)]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
