/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  VolumeX, 
  Cpu, 
  ArrowRight, 
  Sparkles, 
  Layers,
  ChevronDown
} from 'lucide-react';

// Custom Premium-reformed Components
import CommandTerminal from './components/CommandTerminal';
import Hero3DVideo from './components/Hero3DVideo';
import StorytellingProblem from './components/StorytellingProblem';
import InteractiveScanner from './components/InteractiveScanner';
import NeuralEcosystem from './components/NeuralEcosystem';
import CommercialAIFlow from './components/CommercialAIFlow';
import OperationalMatrix from './components/OperationalMatrix';
import CompanyTransformation from './components/CompanyTransformation';
import DiagnosticForm from './components/DiagnosticForm';

// Audio controls
import { playClickFeedback, stopAmbientHum, playAmbientHum } from './utils/audio';

export default function App() {
  const [systemLoaded, setSystemLoaded] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const toggleSound = () => {
    setAudioEnabled(v => {
      const next = !v;
      playClickFeedback();
      if (!next) {
        stopAmbientHum();
      } else {
        playAmbientHum();
      }
      return next;
    });
  };

  const scrollToDiagnostics = () => {
    playClickFeedback();
    const el = document.getElementById('secao_diagnostico_cta');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050816] text-[#E2E8F0] selection:bg-[#3B82F6] selection:text-white font-sans overflow-x-hidden">
      
      {/* Background elegant star fields & deep glowing spots */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(93,169,255,0.06)_0%,transparent_50%)] pointer-events-none z-0" />
      <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#3B82F6]/3 filter blur-[120px] pointer-events-none z-0" />

      {/* Modern, luxurious entrance slideshow loading sequence */}
      <AnimatePresence mode="wait">
        {!systemLoaded && (
          <CommandTerminal onComplete={() => setSystemLoaded(true)} />
        )}
      </AnimatePresence>

      {/* Main Experience layout */}
      {systemLoaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          {/* Sticky Nav Bar */}
          <header className="sticky top-0 bg-[#050816]/75 backdrop-blur-xl border-b border-white/5 h-20 flex items-center justify-between px-6 md:px-12 z-40 transition-colors">
            <div className="flex items-center gap-3">
              {/* Glossy Logo icon */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/0 border border-white/15 flex items-center justify-center font-display font-extrabold text-white text-lg tracking-tighter shadow-xl">
                F5
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-display font-black text-[#F8FAFC] tracking-wider uppercase">F5 INTELLIGENCE</span>
                <span className="text-[8px] font-mono text-[#5DA9FF] tracking-widest uppercase">COMMAND CENTER</span>
              </div>
            </div>

            {/* Menu Links */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-mono text-[#E2E8F0]/60 tracking-widest uppercase">
              <a href="#problema_section" className="hover:text-white transition">Problema</a>
              <a href="#metodo_section" className="hover:text-white transition">Método</a>
              <a href="#ecossistema_section" className="hover:text-white transition">Ecossistema</a>
              <a href="#ia_vendedora_section" className="hover:text-white transition">IA Vendas</a>
              <a href="#transformacao_section" className="hover:text-white transition">Transformação</a>
            </nav>

            {/* Right Controls Area */}
            <div className="flex items-center gap-4">
              {/* Audio Toggle */}
              <button
                onClick={toggleSound}
                className="p-2.5 rounded-full border border-white/5 bg-[#080B14] text-[#E2E8F0]/50 hover:text-white hover:border-[#3B82F6]/40 cursor-pointer transition active:scale-95"
                title={audioEnabled ? "Mutar Som" : "Ativar Som"}
              >
                {audioEnabled ? <Volume2 className="w-4 h-4 text-[#5DA9FF]" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                onClick={scrollToDiagnostics}
                className="px-6 py-2.5 rounded-full bg-white text-[#050816] font-display font-bold text-xs tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.25)] hover:scale-103 active:scale-95 cursor-pointer"
              >
                Iniciar Diagnóstico
              </button>
            </div>
          </header>

          {/* HERO SECTION */}
          <section id="hero_section" className="relative min-h-[90vh] flex flex-col justify-center items-center py-20 px-6 md:px-12 border-b border-white/5 overflow-hidden">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              
              {/* LEFT COLUMN: Luxurious typography */}
              <div className="lg:col-span-7 space-y-8 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/25 text-[#5DA9FF] text-[10px] font-mono uppercase tracking-[0.2em] font-bold">
                  <Cpu className="w-3.5 h-3.5" />
                  Inteligência Artificial Premium
                </div>

                <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black leading-[1.05] tracking-tight uppercase text-white">
                  SUA EMPRESA<br /> FUNCIONA.<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5DA9FF] via-white to-[#3B82F6]">MAS NÃO NA SUA CAPACIDADE MÁXIMA.</span>
                </h1>

                {/* Styled bullet list structure */}
                <div className="space-y-3 pl-1 font-sans text-sm md:text-base text-[#E2E8F0]/75 tracking-wide leading-relaxed">
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5DA9FF]" />
                    <span>Detectamos gargalos invisíveis.</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5DA9FF]" />
                    <span>Estruturamos operações.</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5DA9FF]" />
                    <span>Implementamos sistemas inteligentes.</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5DA9FF]" />
                    <span>Escalamos resultados.</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                  <button
                    onClick={scrollToDiagnostics}
                    className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-white to-[#F8FAFC] text-[#050816] font-display font-bold tracking-wider text-xs uppercase overflow-hidden rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-103 cursor-pointer"
                  >
                    INICIAR DIAGNÓSTICO
                    <ArrowRight className="w-4 h-4 text-[#050816] group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: Float Blocks (replaces dashboard) */}
              <div className="lg:col-span-5 flex justify-center items-center">
                <Hero3DVideo />
              </div>

            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-45 pointer-events-none animate-bounce">
              <span className="text-[9px] font-mono uppercase tracking-[0.25em]">Explore a solução</span>
              <ChevronDown className="w-4 h-4 text-[#5DA9FF]" />
            </div>
          </section>

          {/* SECTION 2 - PROBLEMA (STORYTELLING) */}
          <section id="problema_section" className="py-24 px-6 md:px-12 border-b border-white/5 bg-[#080B14]/40 relative">
            <StorytellingProblem />
          </section>

          {/* SECTION 3 - MÉTODO F5 */}
          <section id="metodo_section" className="py-24 px-6 md:px-12 border-b border-white/5 relative">
            <InteractiveScanner />
          </section>

          {/* SECTION 4 - ECOSSISTEMA F5 */}
          <section id="ecossistema_section" className="py-24 px-6 md:px-12 border-b border-white/5 bg-[#080B14]/40 relative">
            <NeuralEcosystem />
          </section>

          {/* SECTION 5 - IA COMERCIAL / FLUXO */}
          <section id="ia_vendedora_section" className="py-24 px-6 md:px-12 border-b border-white/5 relative">
            <CommercialAIFlow />
          </section>

          {/* SECTION 6 - CENTRAL DE CONTROLE TÁTICO */}
          <section id="gerente_section" className="py-24 px-6 md:px-12 border-b border-white/5 bg-[#080B14]/40 relative">
            <div className="space-y-12 max-w-5xl mx-auto">
              <div className="text-center space-y-3">
                <span className="text-[10px] font-mono tracking-[0.25em] text-[#5DA9FF] block uppercase font-bold">Visibilidade Corporativa Avançada</span>
                <h2 className="text-2xl md:text-4xl font-display font-black text-white uppercase tracking-tight">
                  Central de Controle Holográfico
                </h2>
                <p className="text-xs text-[#E2E8F0]/50 font-sans max-w-sm mx-auto">
                  Sem decorações fúteis ou fotos estáticas. Nosso foco é fornecer visibilidade de KPI tático do seu lucro comercial.
                </p>
              </div>

              <OperationalMatrix />
            </div>
          </section>

          {/* SECTION 7 - TRANSFORMAÇÃO */}
          <section id="transformacao_section" className="py-24 px-6 md:px-12 border-b border-white/5 relative">
            <CompanyTransformation />
          </section>

          {/* DIAGNOSTIC FORM SECTION (FINAL CTA) */}
          <section id="secao_diagnostico_cta" className="py-28 px-6 md:px-12 relative bg-gradient-to-t from-slate-950 via-[#050816] to-[#050816] border-b border-white/5">
            <div className="max-w-4xl mx-auto space-y-12 relative z-10">
              
              <div className="text-center space-y-4">
                <span className="text-[10px] font-mono tracking-[0.25em] text-[#5DA9FF] block uppercase font-bold">Plataforma de Avaliação</span>
                <h3 className="text-3xl sm:text-5xl font-display font-black leading-tight text-white tracking-tight uppercase">
                  SUA EMPRESA NÃO PRECISA DE MAIS FERRAMENTAS.<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5DA9FF] to-[#3B82F6]">PRECISA DE UM SISTEMA QUE FUNCIONE.</span>
                </h3>
                <p className="text-xs text-[#E2E8F0]/50 font-sans max-w-md mx-auto">
                  Preencha o formulário abaixo para requisitar sua análise diagnóstica gratuita do ecossistema comercial e estruturar seus resultados de ponta a ponta.
                </p>
              </div>

              <DiagnosticForm />

            </div>
          </section>

          {/* Luxo Minimalist Footer */}
          <footer className="bg-[#040610] py-16 px-6 md:px-12 font-sans text-xs text-slate-500 relative overflow-hidden">
            {/* Soft background blue glow line on top */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#5DA9FF]/15 to-transparent pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] h-[50px] bg-[#3B82F6]/5 rounded-b-full filter blur-xl pointer-events-none" />

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
              
              <div className="flex flex-col items-center md:items-start gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-white/10 to-white/0 border border-white/15 flex items-center justify-center font-display font-extrabold text-[#F8FAFC]">
                    F5
                  </div>
                  <span className="text-sm font-display font-black tracking-wider text-white">F5 INTELIGÊNCIA</span>
                </div>
                <p className="text-[10px] text-zinc-600 mt-1">Transformando operações comerciais táticas em ecossistemas integrados escaláveis de alto valor.</p>
              </div>

              <div className="flex gap-8 font-mono text-[10px] uppercase tracking-wider text-[#E2E8F0]/40">
                <a href="#problema_section" className="hover:text-white transition">Problema</a>
                <a href="#metodo_section" className="hover:text-white transition">Método</a>
                <a href="#ecossistema_section" className="hover:text-white transition">Ecossistema</a>
                <a href="#ia_vendedora_section" className="hover:text-white transition">IA Vendas</a>
              </div>

              <div className="text-center md:text-right text-[10px] text-zinc-600 font-mono">
                Desenvolvimento Premium F5 v5.0<br />
                Todos os direitos reservados. © {new Date().getFullYear()}
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
}
