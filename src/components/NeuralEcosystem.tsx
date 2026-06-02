/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Cpu, Globe, Smartphone, RefreshCw, GraduationCap, ClipboardList, Sparkles, Activity } from 'lucide-react';
import { playClickFeedback } from '../utils/audio';

interface OrbitItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  explanation: string;
  valueBoost: string;
  angle: number; // angle in degrees for orbital placement
}

export default function NeuralEcosystem() {
  const [activeItem, setActiveItem] = useState<OrbitItem | null>(null);

  const orbitingElements: OrbitItem[] = [
    {
      id: 'crm',
      name: 'CRM Integrado',
      icon: Settings,
      explanation: 'Estruturação automatizada e preenchimento de propostas direto no pipeline de vendas sem perdas.',
      valueBoost: 'Garante 99.8% do rastreamento de dados históricos',
      angle: 0
    },
    {
      id: 'ia',
      name: 'Agentes IA',
      icon: Cpu,
      explanation: 'Triagem cognitiva avançada que dialoga de forma humana e qualifica clientes em instantes.',
      valueBoost: 'Diminui tempo de primeira resposta para 8 segundos',
      angle: 51.4
    },
    {
      id: 'sites',
      name: 'Sites Premium',
      icon: Globe,
      explanation: 'Interfaces de conversão ultra velozes que encantam compradores corporativos e indexam no Google.',
      valueBoost: 'Tempo de carregamento inferior a 0.4 segundos',
      angle: 102.8
    },
    {
      id: 'apps',
      name: 'Aplicativos Mobile',
      icon: Smartphone,
      explanation: 'Plataformas seguras que fidelizam clientes táticos com notificações push e lembretes automáticos.',
      valueBoost: 'Duplica taxas gerais de retenção e recompra',
      angle: 154.2
    },
    {
      id: 'automacao',
      name: 'Automação Geral',
      icon: RefreshCw,
      explanation: 'Conexões de APIs eliminando controles manuais desnecessários e planilhas paralelas.',
      valueBoost: 'Elimina 12 a 15 horas manuais por semana',
      angle: 205.6
    },
    {
      id: 'treinamentos',
      name: 'Treinamentos',
      icon: GraduationCap,
      explanation: 'Capacitação tática de vendedores focada em contornos eficientes de objeções e persuasão avançada.',
      valueBoost: 'Aumenta fechamentos em canais telefônicos em 45%',
      angle: 257
    },
    {
      id: 'gestao',
      name: 'Gestão Inteligente',
      icon: ClipboardList,
      explanation: 'Reestruturação dos rituais, rotinas e metas de vendas corporativas com OKRs precisos.',
      valueBoost: 'Otimização operacional total das equipes de campo',
      angle: 308.4
    }
  ];

  const handleHover = (item: OrbitItem | null) => {
    setActiveItem(item);
    if (item) {
      playClickFeedback();
    }
  };

  return (
    <div id="neural_core_ecosystem" className="w-full max-w-5xl mx-auto bg-slate-950/30 border border-white/5 rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden select-none">
      
      {/* Interactive header tag */}
      <div className="absolute top-4 left-6 text-[10px] font-mono text-[#5DA9FF] flex items-center gap-2 uppercase tracking-widest">
        <Sparkles className="w-4 h-4 animate-pulse text-[#5DA9FF]" />
        Núcleo Tecnológico F5
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-6">
        
        {/* Left Side: Orbit system area */}
        <div className="col-span-1 lg:col-span-7 relative h-[360px] md:h-[420px] flex items-center justify-center">
          
          {/* Orbital path rings */}
          <div className="absolute w-[240px] h-[240px] md:w-[280px] md:h-[280px] rounded-full border border-dashed border-[#5DA9FF]/10 pointer-events-none animate-[spin_60s_linear_infinite]" />
          <div className="absolute w-[160px] h-[160px] md:w-[180px] md:h-[180px] rounded-full border border-white/5 pointer-events-none animate-[spin_30s_linear_infinite_reverse]" />

          {/* CENTRAL CORE: Esfera metálica branca e azul */}
          <div className="absolute z-20 flex flex-col items-center justify-center">
            <motion.div
              animate={{
                scale: [0.97, 1.03, 0.97],
                boxShadow: [
                  '0 0 35px rgba(93, 169, 255, 0.3)',
                  '0 0 50px rgba(59, 130, 246, 0.5)',
                  '0 0 35px rgba(93, 169, 255, 0.3)'
                ]
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut"
              }}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-[#F8FAFC] via-[#5DA9FF] to-[#1E3A8A] flex flex-col items-center justify-center border-2 border-white/30 relative overflow-hidden"
            >
              {/* Metallic surface glaze reflections */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/10 skew-y-12 transform -translate-y-4 pointer-events-none" />
              
              <span className="text-2xl font-black font-display text-white tracking-widest">F5</span>
              <span className="text-[6px] font-mono tracking-widest text-[#F8FAFC] uppercase font-bold mt-1">CORE NÚCLEO</span>
            </motion.div>
          </div>

          {/* Satellite Orbit Elements */}
          {orbitingElements.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = activeItem?.id === item.id;
            
            // Convert angle to Cartesian coordinates (assume radius of 120px)
            const radian = (item.angle * Math.PI) / 180;
            const radius = 125; // in pixels
            const x = Math.cos(radian) * radius;
            const y = Math.sin(radian) * radius;

            return (
              <div
                key={item.id}
                className="absolute z-10 transition-all duration-300"
                style={{
                  transform: `translate(${x}px, ${y}px)`
                }}
              >
                {/* SVG connection lines representing links from core */}
                <svg className="absolute -z-10 top-1/2 left-1/2 w-[240px] h-[240px] pointer-events-none transform -translate-x-1/2 -translate-y-1/2">
                  <line
                    x1="120"
                    y1="120"
                    x2={120 + Math.cos(radian) * 70}
                    y2={120 + Math.sin(radian) * 70}
                    stroke={isSelected ? '#5DA9FF' : 'rgba(255,255,255,0.06)'}
                    strokeWidth={isSelected ? '2' : '1'}
                    className="transition-colors duration-300"
                  />
                </svg>

                <button
                  onMouseEnter={() => handleHover(item)}
                  onMouseLeave={() => setActiveItem(null)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#3B82F6] to-[#1E3A8A] text-white border-2 border-[#5DA9FF] scale-110 shadow-[0_0_20px_rgba(93,169,255,0.4)]'
                      : 'bg-[#080B14] text-[#E2E8F0]/50 border border-white/5 hover:border-white/20 hover:text-white'
                  }`}
                  aria-label={item.name}
                >
                  <Icon className="w-5 h-5" />
                </button>

                {/* Satellite small labels */}
                <span className={`absolute top-14 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-mono tracking-wider px-2 py-0.5 rounded border pointer-events-none uppercase transition-all duration-300 ${
                  isSelected 
                    ? 'bg-[#3B82F6] border-[#5DA9FF] text-white font-extrabold' 
                    : 'bg-black/60 border-white/5 text-[#E2E8F0]/30'
                }`}>
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right Side: Description popup explaining the hovered orbit element */}
        <div className="col-span-1 lg:col-span-5 h-[300px] bg-[#080B14]/80 border border-white/5 shadow-xl rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
          {/* Background scanning graph overlay */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#3B82F6]/5 to-transparent pointer-events-none" />

          <AnimatePresence mode="wait">
            {activeItem ? (
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-4 h-full flex flex-col justify-between relative z-10"
              >
                <div>
                  <span className="text-[10px] font-mono text-[#5DA9FF] uppercase tracking-widest font-bold">
                    Integração Orbitando
                  </span>
                  <h4 className="text-xl font-display font-black text-white mt-1 uppercase">
                    {activeItem.name}
                  </h4>
                </div>

                <div className="p-3.5 bg-slate-950/60 border border-white/5 rounded-xl text-xs text-[#E2E8F0]/70 font-sans leading-relaxed">
                  {activeItem.explanation}
                </div>

                <div className="p-3 bg-emerald-950/30 border border-emerald-500/20 rounded-xl flex items-center justify-between text-xs font-mono text-emerald-400">
                  <span className="flex items-center gap-1.5 uppercase font-bold text-[10px]">
                    <Activity className="w-3.5 h-3.5" />
                    Ganho F5:
                  </span>
                  <span className="font-extrabold text-[10px] bg-emerald-900/20 px-2 py-0.5 rounded">
                    {activeItem.valueBoost}
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="ecosystem-placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center text-center h-full py-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-slate-950/80 border border-white/5 flex items-center justify-center animate-pulse">
                  <Activity className="w-5 h-5 text-slate-600" />
                </div>
                <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                  SISTEMA EM AUTO-PILOTO
                </h4>
                <p className="text-xs text-slate-500 font-sans max-w-xs leading-relaxed">
                  Passe o mouse sobre os satélites que orbitam a esfera metálica F5 para abrir as especificações técnicas e micro-interações de cada pilar.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
