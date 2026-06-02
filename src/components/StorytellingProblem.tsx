/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, ShieldAlert, Sparkles, Network, Terminal, CheckCircle2, AlertTriangle, Check } from 'lucide-react';
import { playClickFeedback, playRadarSweep, playRepairSound } from '../utils/audio';

export default function StorytellingProblem() {
  const [isAIActive, setIsAIActive] = useState(false);

  const modules = [
    { name: 'Anúncios / Leads', desc: 'Campanhas ativas gerando contatos', xError: -110, yError: -80, xSuccess: -150, ySuccess: -30, role: 'input' },
    { name: 'WhatsApp Comercial', desc: 'Primeiro contato com o comprador', xError: 110, yError: -90, xSuccess: 150, ySuccess: -30, role: 'input' },
    { name: 'CRM de Vendas', desc: 'Gestão de propostas e leads', xError: -120, yError: 80, xSuccess: -150, ySuccess: 60, role: 'output' },
    { name: 'Atendimento & Triagem', desc: 'Perguntas e agendamento de chamada', xError: 120, yError: 90, xSuccess: 150, ySuccess: 60, role: 'output' },
  ];

  const toggleAI = () => {
    setIsAIActive(prev => {
      const next = !prev;
      playClickFeedback();
      if (next) {
        playRadarSweep();
        setTimeout(() => {
          playRepairSound();
        }, 600);
      }
      return next;
    });
  };

  return (
    <div id="story_problem_container" className="w-full max-w-5xl mx-auto bg-slate-950/20 border border-white/5 rounded-3xl p-6 md:p-10 relative overflow-hidden">
      {/* Background soft lighting */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#5DA9FF]/5 blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Storytelling copy */}
        <div className="col-span-1 lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/25 text-[#5DA9FF] text-[10px] font-mono uppercase tracking-[0.2em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5DA9FF]" />
            Storytelling Visual F5
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight leading-none text-[#F8FAFC]">
            EMPRESAS NÃO TRAVAM POR FALTA DE ESFORÇO.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5DA9FF] to-white">ELAS TRAVAM POR SISTEMAS DESCONECTADOS.</span>
          </h2>

          <div className="space-y-4 text-sm text-[#E2E8F0]/70 font-sans leading-relaxed">
            <p>
              Muitos diretores injetam capital em tráfego pago ou contratam novos representantes táticos, acreditando que a solução é aumentar o volume bruto de entrada.
            </p>
            <p>
              Contudo, sem uma arquitetura unificada, os dados vazam constantemente. O contato esfria por lentidão, as anotações do vendedor se perdem e as ferramentas contratadas funcionam como silos isolados sem diálogo integrador.
            </p>
          </div>

          {/* Core Toggle call to action */}
          <div className="pt-4">
            <button
              onClick={toggleAI}
              className={`px-6 py-3 rounded-full font-display font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                isAIActive 
                  ? 'bg-gradient-to-r from-[#3B82F6] to-[#5DA9FF] text-white shadow-[0_0_25px_rgba(93,169,255,0.3)]' 
                  : 'bg-white/10 hover:bg-white/15 border border-white/10 text-white'
              }`}
            >
              <span>{isAIActive ? 'REORGANIZAÇÃO CONCLUÍDA' : 'ATIVAR INTELIGÊNCIA INTEGRADA'}</span>
              <Network className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Side: Visual Canvas showing the modules and lines */}
        <div className="col-span-1 lg:col-span-7 h-[360px] md:h-[400px] border border-white/5 bg-[#080B14]/80 backdrop-blur-md rounded-2xl relative flex items-center justify-center p-6 shadow-xl overflow-hidden select-none">
          
          {/* Continuous slow background scanner grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[length:24px_24px] pointer-events-none" />

          {/* Scanner horizontal beam sweeping when AI is active */}
          {isAIActive && (
            <motion.div
              initial={{ y: -200 }}
              animate={{ y: 200 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#5DA9FF]/55 to-transparent blur-[1px] pointer-events-none z-20"
            />
          )}

          {/* Central Connecting Core (White/Blue glowing sphere) */}
          <div className="absolute z-10">
            <motion.div
              animate={{
                scale: isAIActive ? 1.15 : 0.9,
                opacity: isAIActive ? 1 : 0.3,
                boxShadow: isAIActive ? '0 0 40px rgba(93, 169, 255, 0.4)' : '0 0 10px rgba(255,255,255,0.05)'
              }}
              className={`w-16 h-16 rounded-full flex flex-col items-center justify-center relative border transition-all duration-700 ${
                isAIActive 
                  ? 'bg-[#050816] border-[#5DA9FF]' 
                  : 'bg-slate-950 border-white/10'
              }`}
            >
              <Sparkles className={`w-6 h-6 ${isAIActive ? 'text-[#5DA9FF]' : 'text-white/20'}`} />
              <span className="text-[7px] font-mono tracking-wider font-extrabold uppercase mt-1 text-slate-500">IA CORE</span>
            </motion.div>
          </div>

          {/* Draw connecting lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {modules.map((m, idx) => {
              const startX = 220; // assumed center coordinate relative
              const startY = 180;
              const curX = isAIActive ? 220 + m.xSuccess * 0.9 : 220 + m.xError * 0.9;
              const curY = isAIActive ? 180 + m.ySuccess * 0.9 : 180 + m.yError * 0.9;

              return (
                <g key={idx}>
                  <motion.line
                    x1={startX}
                    y1={startY}
                    x2={curX}
                    y2={curY}
                    stroke={isAIActive ? '#3B82F6' : '#ffffff'}
                    strokeWidth={isAIActive ? '1.5' : '1'}
                    strokeDasharray={isAIActive ? 'none' : '4, 4'}
                    animate={{
                      opacity: isAIActive ? [0.2, 0.8, 0.2] : 0.15,
                    }}
                    transition={{
                      repeat: isAIActive ? Infinity : 0,
                      duration: 2.5
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Floating misaligned or aligned modules */}
          {modules.map((m, idx) => {
            const currentX = isAIActive ? m.xSuccess * 0.9 : m.xError * 0.9;
            const currentY = isAIActive ? m.ySuccess * 0.9 : m.yError * 0.9;
            
            return (
              <motion.div
                key={idx}
                animate={{
                  x: currentX,
                  y: currentY,
                  rotate: isAIActive ? 0 : [idx*8, idx*-5, idx*4][idx % 3],
                  borderColor: isAIActive ? 'rgba(93, 169, 255, 0.4)' : 'rgba(255, 255, 255, 0.04)',
                }}
                transition={{
                  type: 'spring',
                  stiffness: 85,
                  damping: 15,
                  delay: idx * 0.05
                }}
                className={`absolute p-3 rounded-xl border w-44 hover:shadow-lg transition-colors duration-300 ${
                  isAIActive 
                    ? 'bg-[#080B14] border-[#3B82F6] text-white' 
                    : 'bg-[#04060c] text-[#E2E8F0]/30 border-dashed border-white/5'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-[8px] font-mono uppercase tracking-wider font-bold ${
                    isAIActive ? 'text-[#5DA9FF]' : 'text-slate-600'
                  }`}>
                    {m.role === 'input' ? 'MÓDULO ENTRADA' : 'MÓDULO SAÍDA'}
                  </span>
                  
                  {isAIActive ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  )}
                </div>

                <h4 className={`text-xs font-display font-extrabold tracking-wide mt-1 ${isAIActive ? 'text-[#F8FAFC]' : 'text-[#E2E8F0]/40'}`}>
                  {m.name}
                </h4>
                <p className="text-[9px] text-zinc-500 font-sans leading-tight mt-1">
                  {m.desc}
                </p>

                <div className="flex items-center gap-1 mt-2 border-t border-white/5 pt-1.5">
                  {isAIActive ? (
                    <>
                      <Check className="w-2.5 h-2.5 text-emerald-400" />
                      <span className="text-[8px] text-emerald-400 font-mono tracking-widest uppercase font-bold">FLEXÍVEL & ATIVO</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-2.5 h-2.5 text-amber-500 animate-bounce" />
                      <span className="text-[8px] text-amber-500/80 font-mono tracking-widest uppercase font-bold">ISOLADO / FLUTUANTE</span>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}

          {/* Floating absolute Status Card bottom center */}
          <div className="absolute bottom-4 left-4 right-4 py-2 px-4 rounded-xl bg-[#050816]/90 border border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isAIActive ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-400 animate-pulse'}`} />
              STATUS OPERACIONAL DO COMUTAÇÃO
            </span>

            <span className={`font-bold ${isAIActive ? 'text-[#5DA9FF]' : 'text-amber-500'}`}>
              {isAIActive ? 'CONEXÃO TOTAL CORPORATIVA' : 'OPERAÇÃO CAÓTICA DESAJUSTADA'}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
