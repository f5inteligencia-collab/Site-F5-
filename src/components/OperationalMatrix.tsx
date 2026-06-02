/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Server, LineChart, Shield, LayoutGrid, BarChart2, Database, Layers } from 'lucide-react';
import { playClickFeedback, playRadarSweep } from '../utils/audio';

export default function OperationalMatrix() {
  const [activeTab, setActiveTab] = useState<'kpis' | 'infrastructure' | 'history'>('kpis');

  const metricDials = [
    { label: 'Sincronização de Tráfego', rate: '99.8%', flux: 'Total', status: 'optimal' },
    { label: 'Atendimento por Agente IA', rate: '8s', flux: 'Instantâneo', status: 'optimal' },
    { label: 'Eficiência de Funil', rate: 'x4.1', flux: 'Otimizado', status: 'optimal' },
    { label: 'Taxa de Retenção Ativa', rate: '95.2%', flux: 'Estável', status: 'optimal' }
  ];

  return (
    <div id="operational_tactical_matrix" className="w-full max-w-5xl mx-auto bg-slate-950/40 border border-white/5 rounded-3xl p-6 relative overflow-hidden shadow-2xlSelectNone">
      
      {/* Background radial soft light gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#3B82F6]/5 blur-[120px] pointer-events-none" />

      {/* Main Grid head */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#5DA9FF] animate-pulse" />
            <h3 className="text-[10px] font-mono text-[#5DA9FF] tracking-widest uppercase font-bold">
              Painel Corporativo Unificado
            </h3>
          </div>
          <p className="text-xl font-display font-black text-white uppercase mt-1 tracking-wide">
            Central de Controle de Resultados
          </p>
        </div>

        {/* Tactical Tabs selection */}
        <div className="flex gap-1 p-1 bg-slate-900 border border-white/5 rounded-full h-10 items-center">
          {(['kpis', 'infrastructure', 'history'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                playClickFeedback();
              }}
              className={`px-4 py-1.5 rounded-full text-[9px] uppercase font-mono tracking-widest transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-white text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'kpis' ? 'Indicadores KPIs' : tab === 'infrastructure' ? 'Atributos Core' : 'Sinergia Operacional'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Left Side: interactive layout */}
        <div className="col-span-1 md:col-span-8 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {activeTab === 'kpis' && (
              <motion.div
                key="kpi-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
              >
                {metricDials.map((dial, idx) => (
                  <div key={idx} className="p-4 bg-[#080B14] border border-white/5 rounded-2xl flex flex-col justify-between h-28 relative group hover:border-[#3B82F6]/30 transition-all">
                    <span className="text-[9px] text-[#E2E8F0]/40 font-mono block uppercase tracking-wider font-bold">{dial.label}</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-display font-black text-white">{dial.rate}</span>
                      <span className="text-[9px] text-emerald-400 font-mono font-bold bg-emerald-950/40 border border-emerald-500/20 px-1.5 py-0.5 rounded-full">{dial.flux}</span>
                    </div>
                    <div className="text-[8px] text-[#5DA9FF] font-mono uppercase bg-[#3B82F6]/10 w-fit px-2 py-0.5 rounded-md flex items-center gap-1.5 font-bold border border-[#3B82F6]/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5DA9FF]" />
                      MODULO INTEGRADO ACTIVO
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'infrastructure' && (
              <motion.div
                key="infra-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-5 bg-[#080B14] border border-white/5 rounded-2xl space-y-4 w-full"
              >
                <div className="space-y-3 font-mono text-xs text-slate-300">
                  <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-white/5">
                    <span className="flex items-center gap-2 font-bold text-white"><Cpu className="w-4 h-4 text-[#5DA9FF]" /> Robôs de Atendimento Express v24</span>
                    <span className="text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/15">SINC (100%)</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-white/5">
                    <span className="flex items-center gap-2 font-bold text-white"><Database className="w-4 h-4 text-[#5DA9FF]" /> Atribuição de Meta de Campanhas</span>
                    <span className="text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/15">ATIVO & SEGURO</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-white/5">
                    <span className="flex items-center gap-2 font-bold text-white"><Layers className="w-4 h-4 text-[#5DA9FF]" /> Barramento de APIs do CRM Operacional</span>
                    <span className="text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/15">CONECTADO</span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div
                key="history-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-5 bg-[#080B14] border border-white/5 rounded-2xl space-y-4 w-full"
              >
                <h4 className="text-xs font-mono text-[#5DA9FF] uppercase tracking-widest font-bold">
                  Evolução do Índice de Integração Semanal
                </h4>
                <div className="h-28 flex items-end justify-between gap-2 border-b border-white/5 pb-1 mt-2">
                  {[35, 42, 49, 58, 65, 75, 82, 94, 98].map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[8px] font-mono text-slate-500">{val}%</span>
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${val}%` }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        className="w-full bg-[#3B82F6] rounded-t-sm relative"
                      >
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/40" />
                      </motion.div>
                      <span className="text-[7px] font-mono text-zinc-600 uppercase mt-1">S0{i+1}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Info Feed */}
        <div className="col-span-1 md:col-span-4 bg-[#080B14] border border-white/5 rounded-2xl p-5 flex flex-col justify-between h-full font-sans text-xs text-slate-300">
          <div className="space-y-4">
            <span className="text-[9px] text-[#E2E8F0]/30 block uppercase font-mono tracking-widest font-bold">Relatórios Táticos</span>
            
            <div className="space-y-3.5">
              <div className="flex gap-2.5">
                <span className="text-[#5DA9FF] font-bold">✦</span>
                <div>
                  <h5 className="font-display font-bold text-white text-xs">Visibilidade Estendida</h5>
                  <p className="text-[10px] text-zinc-500 leading-normal mt-0.5">Sem maquiagens ou layouts confusos. Focamos em disponibilizar a saúde real do seu funil e da equipe comercial.</p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <span className="text-[#5DA9FF] font-bold">✦</span>
                <div>
                  <h5 className="font-display font-bold text-white text-xs">Conectividade Unificada</h5>
                  <p className="text-[10px] text-zinc-500 leading-normal mt-0.5">Cada lead que entra no site é imediatamente catalogado, agendado e engajado, estancando desperdícios.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5">
            <span className="text-[8px] text-zinc-600 block uppercase font-mono font-bold tracking-widest mb-1">MÉTRICA GERAL PREVISTA</span>
            <div className="text-[11px] text-[#5DA9FF] font-display font-black uppercase tracking-wider">
              ESTABILIDADE & ESCALA
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
