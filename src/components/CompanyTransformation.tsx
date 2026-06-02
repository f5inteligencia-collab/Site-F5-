/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, RefreshCcw, Sparkles, LayoutGrid, CheckCircle2, AlertCircle } from 'lucide-react';
import { playClickFeedback, playRepairSound, playRadarSweep } from '../utils/audio';

export default function CompanyTransformation() {
  const [isTransformed, setIsTransformed] = useState(false);

  const cubes = [
    { title: 'Vendas', statusError: 'Desligado', statusSuccess: 'Unificado', yError: -60, xError: -120, ySuccess: 0, xSuccess: -150 },
    { title: 'CRM', statusError: 'Desatualizado', statusSuccess: 'Sincronizado', yError: 55, xError: -90, ySuccess: 0, xSuccess: -90 },
    { title: 'Anúncios', statusError: 'Sem Rastreio', statusSuccess: 'Atribuído', yError: -45, xError: 110, ySuccess: 0, xSuccess: -30 },
    { title: 'Finanças', statusError: 'Esquecido', statusSuccess: 'Automático', yError: 60, xError: 120, ySuccess: 0, xSuccess: 30 },
    { title: 'Atendimento', statusError: 'Lento (4h)', statusSuccess: 'Express (8s)', yError: -95, xError: 10, ySuccess: 0, xSuccess: 90 },
    { title: 'KPI Sucesso', statusError: 'Sem Dados', statusSuccess: 'Previsível', yError: 115, xError: -10, ySuccess: 0, xSuccess: 150 },
  ];

  const handleTransform = () => {
    setIsTransformed(prev => {
      const next = !prev;
      playClickFeedback();
      if (next) {
        playRepairSound();
      } else {
        playRadarSweep();
      }
      return next;
    });
  };

  return (
    <div id="company_transformation_main" className="w-full max-w-5xl mx-auto bg-slate-950/20 border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden select-none">
      {/* Background glow shadow */}
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-[#3B82F6]/5 filter blur-[100px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Story text copy */}
        <div className="col-span-1 lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/25 text-[#5DA9FF] text-[10px] font-mono uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            Metamorfose Estratégica
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight leading-none text-white">
            Transformamos operações desconectadas em máquinas previsíveis de crescimento.
          </h2>

          <p className="text-sm text-[#E2E8F0]/70 font-sans leading-relaxed">
            Unificamos as engrenagens de aquisição, atendimento e controle operacional para garantir velocidade absoluta de conversão e zero de leads deixados para trás no final da esteira.
          </p>

          <div className="pt-2">
            <button
              onClick={handleTransform}
              className={`px-6 py-3 rounded-full font-display font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                isTransformed 
                  ? 'bg-gradient-to-r from-emerald-500 to-[#3B82F6] text-white shadow-[0_0_25px_rgba(52,211,153,0.25)]' 
                  : 'bg-white/10 hover:bg-white/15 border border-white/10 text-white'
              }`}
            >
              <RefreshCcw className={`w-4 h-4 ${isTransformed ? 'animate-spin' : ''}`} />
              <span>{isTransformed ? 'ECOSSISTEMA REORDENADO' : 'INJETAR INTELIGÊNCIA F5'}</span>
            </button>
          </div>
        </div>

        {/* Right Side: Immersive blocks and floating Cubes reorganized animation canvas */}
        <div className="col-span-1 lg:col-span-7 h-[360px] md:h-[400px] bg-[#080B14]/80 border border-white/5 shadow-xl rounded-2xl p-6 relative flex flex-col justify-between items-center overflow-hidden">
          
          <div className="absolute top-3 right-4 text-[10px] font-mono text-[#E2E8F0]/30 uppercase">
            3D Cubes Simulator Matrix
          </div>

          {/* Connected horizontal glow pipeline path when transformed */}
          <AnimatePresence>
            {isTransformed && (
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                exit={{ scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="absolute top-1/2 left-8 right-8 h-[2px] bg-gradient-to-r from-[#1E3A8A] via-[#5DA9FF] to-emerald-400 z-0 origin-center pointer-events-none filter blur-[0.5px] -translate-y-1/2"
              />
            )}
          </AnimatePresence>

          {/* Interactive blocks / cubes floting */}
          <div className="flex-1 w-full relative flex items-center justify-center">
            {cubes.map((cube, idx) => {
              const curX = isTransformed ? cube.xSuccess * 0.9 : cube.xError * 0.9;
              const curY = isTransformed ? cube.ySuccess * 0.9 : cube.yError * 0.9;
              const status = isTransformed ? cube.statusSuccess : cube.statusError;

              return (
                <motion.div
                  key={idx}
                  animate={{
                    x: curX,
                    y: curY,
                    scale: isTransformed ? 0.9 : 1,
                    rotate: isTransformed ? 0 : [idx * 15, idx * -10, idx * 8][idx % 3],
                    borderColor: isTransformed ? 'rgba(52, 211, 153, 0.4)' : 'rgba(255, 255, 255, 0.05)',
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 90,
                    damping: 14,
                    delay: idx * 0.03
                  }}
                  className={`absolute w-32 p-3.5 rounded-xl border z-10 flex flex-col justify-between h-20 shadow-md ${
                    isTransformed 
                      ? 'bg-slate-950 border-emerald-500/40 text-white' 
                      : 'bg-[#04060c] border-dashed border-white/5 text-[#E2E8F0]/30'
                  }`}
                >
                  <span className={`text-[8px] font-mono uppercase tracking-widest font-black ${isTransformed ? 'text-emerald-400 animate-pulse' : 'text-slate-600'}`}>
                    {status}
                  </span>

                  <h4 className={`text-xs font-display font-medium uppercase mt-1 ${isTransformed ? 'text-[#F8FAFC]' : 'text-[#E2E8F0]/20'}`}>
                    {cube.title}
                  </h4>

                  <div className="flex items-center gap-1 mt-1 border-t border-white/5 pt-1 text-[8px] font-mono uppercase text-zinc-500">
                    {isTransformed ? (
                      <>
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                        <span className="text-emerald-400">Ativado</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-2.5 h-2.5 text-amber-500 shrink-0 animate-bounce" />
                        <span>Isolado</span>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Status ticker text bottom bar */}
          <div className="w-full py-2.5 px-4 bg-[#050816]/90 border border-white/5 rounded-xl flex items-center justify-between text-[11px] font-mono text-slate-400 relative z-10">
            <span className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isTransformed ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : 'bg-rose-400 animate-pulse'}`} />
              SISTEMA INTEGRADO OPERACIONAL
            </span>
            <span className={`font-semibold tracking-wider ${isTransformed ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isTransformed ? 'ATRIBUIÇÃO ATIVA 100%' : 'ESTEIRA DESCONECTADA'}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
