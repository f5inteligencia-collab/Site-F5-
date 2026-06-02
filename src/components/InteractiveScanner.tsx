/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Compass, Layers, Milestone, Sparkles, ChevronRight, Activity, TrendingUp, CheckCircle } from 'lucide-react';
import { playClickFeedback, playRadarSweep } from '../utils/audio';

export default function InteractiveScanner() {
  const [activeStage, setActiveStage] = useState(0);
  const [animationTrigger, setAnimationTrigger] = useState(true);

  const stages = [
    {
      title: 'Diagnóstico',
      subtitle: 'Scanner Holográfico Premium',
      short: 'Mapeamento computacional profundo da saúde operacional da empresa.',
      desc: 'Nesta fase primária, nossa inteligência artificial varre o ecossistema ativo de conversação, mapeando os canais vitais e as zonas operacionais invisíveis onde ocorrem vazamentos ou perdas de leads.',
      impact: 'Detecção instantânea de desvios ocultos.',
      icon: Search
    },
    {
      title: 'Mapeamento',
      subtitle: 'Conexões Sendo Desenhadas',
      short: 'Ligação tática e sinergia de plataformas e caminhos de conversão.',
      desc: 'Desenhamos a esteira estratégica unificada. As conexões que estavam quebradas começam a ser escritas em linhas de fluxo diretas integrando anúncios, atendimento em WhatsApp e canais CRM de vendas.',
      impact: 'Canal de dados contínuo e sem costura.',
      icon: Compass
    },
    {
      title: 'Estruturação',
      subtitle: 'Módulos Organizados',
      short: 'Organização e simetria de fluxos e rotinas comerciais.',
      desc: 'Os módulos dispersos alinham-se em uma arquitetura de crescimento robusta. A equipe comercial é imersa em rotinas de alta eficiência, focando exclusivamente em propostas qualificadas.',
      impact: 'Absoluta produtividade de processos.',
      icon: Layers
    },
    {
      title: 'Escala',
      subtitle: 'Métricas em Crescimento Estendido',
      short: 'Estabilização de fluxo, previsibilidade de receita e lucros previsíveis.',
      desc: 'Com o sistema calibrado, as métricas táticas de faturamento crescem em velocidade previsível. O sistema operacional estabiliza e sua empresa vira uma máquina de conversão autônoma.',
      impact: 'Receita escalável e margens blindadas.',
      icon: Milestone
    }
  ];

  const handleStageSelect = (idx: number) => {
    setActiveStage(idx);
    setAnimationTrigger(false);
    playClickFeedback();
    playRadarSweep();
    setTimeout(() => setAnimationTrigger(true), 50);
  };

  // Auto progression for a cinematic slideshow look
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage(prev => (prev + 1) % stages.length);
      setAnimationTrigger(false);
      setTimeout(() => setAnimationTrigger(true), 50);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="interactive_method_scanner" className="w-full max-w-5xl mx-auto bg-slate-950/40 border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden select-none">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#3B82F6]/5 filter blur-[100px] pointer-events-none" />

      {/* Main heading */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/25 text-[#5DA9FF] text-[10px] font-mono uppercase tracking-[0.2em]">
          <Activity className="w-3.5 h-3.5 text-[#5DA9FF]" />
          Tecnologia em 4 Fases
        </div>
        <h2 className="text-2xl md:text-4xl font-display font-black text-[#F8FAFC] uppercase tracking-tight">
          O MÉTODO F5: RECONSTRUÇÃO OPERACIONAL
        </h2>
        <p className="text-xs text-[#E2E8F0]/55 font-sans max-w-md mx-auto">
          Passos precisos orientados para unificar processos e transformar sua empresa em uma máquina previsível.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column: 4 interactive cards */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-3 justify-center">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeStage;

            return (
              <div
                key={idx}
                onClick={() => handleStageSelect(idx)}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 flex items-center gap-4 relative overflow-hidden ${
                  isActive 
                    ? 'bg-[#080B14] border-[#3B82F6] shadow-[0_0_20px_rgba(93,169,255,0.08)] scale-102' 
                    : 'bg-[#04060c]/50 border-white/5 hover:border-white/10 hover:bg-[#04060c]'
                }`}
              >
                {/* Visual number tag */}
                <div className={`p-2.5 rounded-lg border flex items-center justify-center shrink-0 w-11 h-11 transition-all ${
                  isActive ? 'bg-[#3B82F6] text-white border-blue-400/20 shadow-[0_0_12px_rgba(59,130,246,0.3)]' : 'bg-slate-900 text-slate-500 border-white/5'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <span className={`text-[9px] font-mono tracking-widest font-bold uppercase ${isActive ? 'text-[#5DA9FF]' : 'text-slate-500'}`}>
                    FASE 0{idx + 1}
                  </span>
                  <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider block">
                    {stage.title}
                  </h4>
                  <p className="text-[10px] text-zinc-500 truncate mt-0.5 font-sans">
                    {stage.short}
                  </p>
                </div>

                {isActive && (
                  <ChevronRight className="w-4 h-4 text-[#5DA9FF] shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Right column: Dynamic high-fidelity simulated viz screen */}
        <div className="col-span-1 lg:col-span-7 rounded-2xl border border-white/5 bg-[#080B14] p-6 flex flex-col justify-between min-h-[300px] relative overflow-hidden shadow-inner">
          <div className="absolute inset-0 bg-[#050816]/30 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            {animationTrigger && (
              <motion.div
                key={activeStage}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-4 flex flex-col justify-between h-full relative z-10"
              >
                {/* Header detail */}
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pb-2 border-b border-white/5 uppercase">
                  <span>Simulador de Metodologia F5</span>
                  <span className="text-[#5DA9FF] font-bold">FASE 0{activeStage + 1} // ACTIVE</span>
                </div>

                {/* VISUAL COMPONENT AREA WITH DETAILED GRAPHIC BASED ON ACTIVE STAGE */}
                <div className="h-44 flex items-center justify-center p-4 border border-white/5 bg-slate-950/50 rounded-xl relative overflow-hidden">
                  
                  {activeStage === 0 && (
                    <div className="relative w-full h-full flex items-center justify-center">
                      {/* Diagnostic Holographic Grid Sweep */}
                      <div className="absolute inset-x-0 h-[2px] bg-[#3B82F6] blur-[2px] animate-[scan_3s_linear_infinite]" />
                      <div className="grid grid-cols-4 gap-4 w-full px-4">
                        {[1, 2, 3, 4].map((item) => (
                          <div key={item} className="h-16 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-center items-center relative animate-pulse">
                            <span className="text-[8px] font-mono text-zinc-500">CANAL 0{item}</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-[#5DA9FF] mt-1.5" />
                          </div>
                        ))}
                      </div>
                      <span className="absolute bottom-1 font-mono text-[9px] text-[#5DA9FF]/55 tracking-widest uppercase">SCANNING BLUEPRINT ECOSYSTEM...</span>
                    </div>
                  )}

                  {activeStage === 1 && (
                    <div className="relative w-full h-full flex items-center justify-center">
                      {/* Mapping connector lines plotting */}
                      <svg className="absolute inset-0 w-full h-full">
                        <motion.path
                          d="M 50 120 Q 150 20, 250 120 T 450 120"
                          fill="none"
                          stroke="#3B82F6"
                          strokeWidth="2"
                          strokeDasharray="6, 6"
                          animate={{ strokeDashoffset: [0, -30] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        />
                        <motion.circle cx="50" cy="120" r="5" fill="#5DA9FF" />
                        <motion.circle cx="150" cy="70" r="7" fill="#5DA9FF" className="animate-ping" />
                        <motion.circle cx="250" cy="120" r="5" fill="#5DA9FF" />
                        <motion.circle cx="350" cy="170" r="7" fill="#5DA9FF" />
                        <motion.circle cx="450" cy="120" r="5" fill="#5DA9FF" />
                      </svg>
                      <span className="absolute bottom-1 font-mono text-[9px] text-[#5DA9FF]/55 tracking-widest uppercase">CREATING NEURAL BRIDGES...</span>
                    </div>
                  )}

                  {activeStage === 2 && (
                    <div className="relative w-full h-full flex items-center justify-center">
                      {/* Módulos Organizados (aligning blocks) */}
                      <div className="flex gap-4 items-center">
                        <motion.div animate={{ y: [15, 0], opacity: [0.5, 1] }} className="p-3 bg-white/10 border border-white/20 text-[#F8FAFC] text-xs font-display rounded-lg font-bold">CRM</motion.div>
                        <ChevronRight className="w-4 h-4 text-[#5DA9FF] animate-pulse" />
                        <motion.div animate={{ y: [-15, 0], opacity: [0.5, 1] }} className="p-3 bg-slate-900 border border-white/10 text-white text-xs font-display rounded-lg font-bold">IA CORE</motion.div>
                        <ChevronRight className="w-4 h-4 text-[#5DA9FF] animate-pulse" />
                        <motion.div animate={{ y: [15, 0], opacity: [0.5, 1] }} className="p-3 bg-[#1e3a8a] border border-[#5DA9FF]/30 text-white text-xs font-display rounded-lg font-bold">WHATSAPP</motion.div>
                      </div>
                      <span className="absolute bottom-1 font-mono text-[9px] text-[#5DA9FF]/55 tracking-widest uppercase">ALIGNING AND SYMMETRIZING ECOSYSTEM...</span>
                    </div>
                  )}

                  {activeStage === 3 && (
                    <div className="relative w-full h-full flex flex-col justify-end p-4">
                      {/* Escala (metric chart climbing) */}
                      <div className="flex items-end justify-between h-20 w-4/5 mx-auto">
                        {[25, 40, 32, 60, 52, 75, 68, 95].map((val, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${val}%` }}
                            transition={{ duration: 0.6, delay: i * 0.05 }}
                            className="w-4 bg-gradient-to-t from-[#1E3A8A] to-[#5DA9FF] rounded-t-sm relative"
                          >
                            {i === 7 && (
                              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-emerald-400" />
                            )}
                          </motion.div>
                        ))}
                      </div>
                      <span className="absolute bottom-1 font-mono text-[9px] text-[#5DA9FF]/55 tracking-widest uppercase">STABILIZED SCALABILITY VECTOR ACTIVE</span>
                    </div>
                  )}

                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-display font-bold text-[#F8FAFC]">
                    {stages[activeStage].subtitle}
                  </h3>
                  <p className="text-xs text-[#E2E8F0]/75 font-sans leading-relaxed">
                    {stages[activeStage].desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between font-mono text-[11px] text-emerald-400">
                  <span className="flex items-center gap-1.5 font-bold uppercase">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Impacto Esperado:
                  </span>
                  <span className="bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">
                    {stages[activeStage].impact}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
