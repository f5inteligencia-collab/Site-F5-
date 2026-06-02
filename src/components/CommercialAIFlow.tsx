/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Cpu, ShieldCheck, CheckCircle, Award, ArrowRight, Play } from 'lucide-react';
import { playClickFeedback, playRepairSound, playRadarSweep } from '../utils/audio';

export default function CommercialAIFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  const steps = [
    {
      label: 'Mensagem Entra',
      detail: 'Novo lead envia contato no WhatsApp',
      visual: (
        <div className="space-y-2 w-full max-w-xs">
          <div className="p-3.5 bg-slate-900 border border-white/5 rounded-2xl rounded-tl-none font-mono text-xs text-white max-w-[85%] shadow-md">
            <span className="text-[9px] text-slate-500 block font-bold mb-1">CLIENTE COMERCIAL</span>
            "Olá! Enfrentamos problemas técnicos e de conversão de equipe hoje. Fazem auditorias?"
          </div>
        </div>
      )
    },
    {
      label: 'IA Responde',
      detail: 'Análise e resposta expressa com IA em 8s',
      visual: (
        <div className="space-y-2 w-full max-w-xs ml-auto">
          <div className="p-3.5 bg-blue-950/40 border border-[#3B82F6]/30 rounded-2xl rounded-tr-none font-mono text-xs text-[#E2E8F0] shadow-md relative">
            <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#5DA9FF] animate-ping" />
            <span className="text-[9px] text-[#5DA9FF] block font-bold mb-1">F5 COGNITIVE BOT</span>
            "Olá! Sim, mapeamos gargalos e reestruturamos processos com IA integrada no seu CRM. Posso agendar sua chamada?"
          </div>
        </div>
      )
    },
    {
      label: 'Lead Qualificado',
      detail: 'Gráficos e critérios de qualificação validados',
      visual: (
        <div className="p-4 bg-[#080B14] border border-emerald-500/30 rounded-2xl flex items-center gap-3 shadow-md w-full max-w-xs mx-auto animate-pulse">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[8px] font-mono tracking-wider text-[#5DA9FF] uppercase font-bold block">Critérios F5 Ativos</span>
            <h5 className="text-xs font-display font-black text-white uppercase">LEAD QUALIFICADO // TIER A</h5>
            <span className="text-[9px] text-emerald-400 font-mono">Alta relevância e intenção</span>
          </div>
        </div>
      )
    },
    {
      label: 'CRM Atualizado',
      detail: 'Gatilho atualiza o pipeline de propostas',
      visual: (
        <div className="p-4 bg-slate-900/90 border border-white/5 rounded-2xl w-full max-w-xs mx-auto shadow-md">
          <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold">PIPELINE DE VENDAS</span>
          <div className="flex items-center justify-between gap-4 mt-2">
            <span className="text-xs text-slate-500 line-through">01. Novo Contato</span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span className="text-xs text-[#5DA9FF] font-bold bg-[#3B82F6]/10 px-2.5 py-1 rounded-md border border-[#3B82F6]/20">02. Call Agendado</span>
          </div>
        </div>
      )
    },
    {
      label: 'Venda Concluída',
      detail: 'Fechamento e faturamento tático no caixa',
      visual: (
        <div className="p-4 bg-gradient-to-br from-[#1E3A8A] to-[#04060c] border-2 border-[#5DA9FF] rounded-2xl w-full max-w-xs mx-auto flex flex-col items-center text-center shadow-[0_0_25px_rgba(93,169,255,0.25)] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5DA9FF] to-white" />
          <Award className="w-8 h-8 text-[#5DA9FF] mb-1 animate-bounce" />
          <span className="text-[9px] font-mono tracking-widest text-[#E2E8F0] uppercase block">Assinatura Digital Ativa</span>
          <h4 className="text-sm font-display font-black text-[#F8FAFC] tracking-wider uppercase mt-1">CONTRATO ASSINADO R$ 120K</h4>
        </div>
      )
    }
  ];

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % steps.length);
      if (currentStep === steps.length - 2) {
        playRepairSound();
      } else {
        playRadarSweep();
      }
    }, 4500);

    return () => clearInterval(timer);
  }, [isRunning, currentStep]);

  const triggerStep = (idx: number) => {
    setIsRunning(false);
    setCurrentStep(idx);
    playClickFeedback();
    if (idx === steps.length - 1) {
      playRepairSound();
    } else {
      playRadarSweep();
    }
  };

  return (
    <div id="commercial_ai_flow_container" className="w-full max-w-5xl mx-auto bg-slate-950/40 border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden select-none">
      
      {/* Background radial soft curves */}
      <div className="absolute bottom-0 right-0 w-[240px] h-[240px] bg-[#3B82F6]/5 filter blur-[100px] pointer-events-none" />

      {/* Grid structure layout split in two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: step list navigation buttons */}
        <div className="col-span-1 lg:col-span-5 space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-widest text-[#5DA9FF] uppercase font-bold block">
              Automação Narrativa de Vendas
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight">
              A ESTEIRA IA COMERCIAL
            </h2>
            <p className="text-xs text-[#E2E8F0]/50 font-sans">
              Veja a engrenagem operando sozinha, desde o primeiro contato até o faturamento integrado.
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-4">
            {steps.map((step, idx) => {
              const isActive = idx === currentStep;
              return (
                <button
                  key={idx}
                  onClick={() => triggerStep(idx)}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'bg-[#080B14] border-[#3B82F6] text-white shadow-[0_4px_12px_rgba(93,169,255,0.06)]' 
                      : 'bg-transparent border-transparent text-[#E2E8F0]/40 hover:text-[#E2E8F0]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold border transition-colors ${
                      isActive ? 'bg-[#3B82F6] border-[#5DA9FF] text-white' : 'bg-slate-900 border-white/5 text-slate-500'
                    }`}>
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className={`text-xs font-display font-bold uppercase ${isActive ? 'text-[#F8FAFC]' : 'text-inherit'}`}>
                        {step.label}
                      </h4>
                      <p className="text-[9px] text-zinc-500 font-sans">
                        {step.detail}
                      </p>
                    </div>
                  </div>

                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5DA9FF] animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Mode Control options */}
          <div className="pt-2">
            <button
              onClick={() => {
                setIsRunning(!isRunning);
                playClickFeedback();
              }}
              className="px-4 py-1.5 rounded-full border border-white/15 bg-[#050816] text-[9px] font-mono tracking-widest text-[#E2E8F0]/60 uppercase flex items-center gap-1.5 hover:text-white transition"
            >
              <Play className={`w-2.5 h-2.5 ${isRunning ? 'animate-spin' : ''}`} />
              {isRunning ? 'MODO AUTOMÁTICO ATIVO' : 'MODO MANUAL (PLAY PARA CICLO)'}
            </button>
          </div>
        </div>

        {/* Right Side: Large high-end animation visualization screen */}
        <div className="col-span-1 lg:col-span-7 h-[280px] md:h-[320px] rounded-2xl border border-white/5 bg-[#080B14] flex items-center justify-center p-6 relative overflow-hidden shadow-inner">
          <div className="absolute inset-0 bg-[#050816]/20 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="w-full flex justify-center items-center"
            >
              {steps[currentStep].visual}
            </motion.div>
          </AnimatePresence>
          
          {/* Progress bar represent current state */}
          <div className="absolute bottom-4 left-6 right-6 h-1 bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#5DA9FF] transition-all duration-500 rounded-full"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
