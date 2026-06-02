/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Activity, Send, CheckCircle2, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { playClickFeedback, playRadarSweep, playRepairSound } from '../utils/audio';

export default function DiagnosticForm() {
  const [formData, setFormData] = useState({
    empresa: '',
    whatsapp: '',
    faturamento: 'ate_50k',
    principalGargalo: 'lead_loss',
    usoCRM: 'nao_tem',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<any | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickFeedback();
    
    if (!formData.empresa || !formData.whatsapp) {
      alert('Por favor, preencha o Nome da Empresa e o WhatsApp.');
      return;
    }

    setIsLoading(true);
    playRadarSweep();

    setTimeout(() => {
      let score = 55; // base score, starting premium-neutral
      let leaks: string[] = [];
      let recommendation = '';

      if (formData.principalGargalo === 'lead_loss') {
        score -= 15;
        leaks.push('Inconsistência identificada: Perda potencial de oportunidades na esteira primária de captação.');
        recommendation = 'Integrar Agentes Cognitivos F5 de triagem expressa para respostas instantâneas em 8 segundos.';
      } else if (formData.principalGargalo === 'slow_support') {
        score -= 10;
        leaks.push('Velocidade de contato do suporte impactando a conversão geral de equipe.');
        recommendation = 'Implantar robôs operacionais integrados com base de conhecimento para triagem de suporte.';
      } else {
        score -= 8;
        leaks.push('Silos de dados desconectados, gerando rotinas manuais redundantes.');
        recommendation = 'Unificar a infraestrutura sob conexões automatizadas entre WhatsApp, sites e CRM.';
      }

      if (formData.usoCRM === 'nao_tem') {
        score -= 15;
        leaks.push('Ausência de canais integrados de dados para atribuição real de canais de anúncios.');
      } else if (formData.usoCRM === 'manual') {
        score -= 8;
        leaks.push('Alimentação intermitente do funil de vendas, gerando planilhas dispersas.');
      }

      const finalHealthScore = Math.max(score, 35);

      setDiagnosticResult({
        score: finalHealthScore,
        leaks,
        recommendation,
        empresa: formData.empresa,
      });

      setIsLoading(false);
      playRepairSound();
    }, 2500);
  };

  const shareOnWhatsApp = () => {
    playClickFeedback();
    if (!diagnosticResult) return;

    const message = `*F5 CORE DIAGNÓSTICO ESTUDO DE FLUXODEFICIENTE*\n\n*Empresa:* ${diagnosticResult.empresa}\n*Índice de Sinergia Geral:* ${diagnosticResult.score}%\n\n*Inconsistências Mapeadas:*\n${diagnosticResult.leaks.map((l: string) => `- ${l}`).join('\n')}\n\n*Recomendação F5:* ${diagnosticResult.recommendation}\n\nSolicito validação detalhada junto à equipe F5 Command Center.`;
    const whatsappLink = `https://wa.me/5548991444158?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, '_blank');
  };

  return (
    <div id="diagnostic_strategic_form" className="w-full max-w-4xl mx-auto bg-slate-950/40 border border-white/5 rounded-3xl p-6 md:p-8 relative shadow-2xl overflow-hidden">
      {/* Background glow shadow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#3B82F6]/5 blur-3xl pointer-events-none" />

      <AnimatePresence mode="wait">
        {!diagnosticResult ? (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Header copy */}
            <div className="text-center space-y-2 pb-4 border-b border-white/5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/25 text-[#5DA9FF] text-[10px] font-mono uppercase tracking-[0.2em]">
                <Activity className="w-3.5 h-3.5 animate-pulse" />
                Auditor de Fluxo Ativo
              </div>
              <h3 className="text-xl md:text-3xl font-display font-black text-white uppercase tracking-tight">
                REQUISITAR MEU DIAGNÓSTICO OPERACIONAL
              </h3>
              <p className="text-xs text-[#E2E8F0]/50 font-sans max-w-md mx-auto">
                Forneça informações reais e nosso algoritmo calculará a maturidade da sua esteira comercial instantaneamente.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Enterprise Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-[#E2E8F0]/40 uppercase font-bold tracking-wider">NOME DA EMPRESA *</label>
                  <input
                    type="text"
                    required
                    value={formData.empresa}
                    onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                    placeholder="Ex: Tesla Brasil Ltda"
                    className="w-full bg-[#080B14] border border-white/5 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#3B82F6] transition-all"
                  />
                </div>

                {/* WhatsApp */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-[#E2E8F0]/40 uppercase font-bold tracking-wider">WHATSAPP COMERCIAL *</label>
                  <input
                    type="tel"
                    required
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="Ex: 5548991444158"
                    className="w-full bg-[#080B14] border border-white/5 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#3B82F6] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Revenue selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-[#E2E8F0]/40 uppercase font-bold tracking-wider">FATURAMENTO MENSAL</label>
                  <select
                    value={formData.faturamento}
                    onChange={(e) => setFormData({ ...formData, faturamento: e.target.value })}
                    className="w-full bg-[#080B14] border border-white/5 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#3B82F6] transition-all"
                  >
                    <option value="ate_50k">Até R$ 50k / mês</option>
                    <option value="50k_150k">De R$ 50k a 150k / mês</option>
                    <option value="150k_500k">De R$ 150k a 500k / mês</option>
                    <option value="acima_500k">Acima de R$ 500k / mês</option>
                  </select>
                </div>

                {/* Primary bottleneck selection */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-[#E2E8F0]/40 uppercase font-bold tracking-wider">PRINCIPAL GARGALO HOJE</label>
                  <select
                    value={formData.principalGargalo}
                    onChange={(e) => setFormData({ ...formData, principalGargalo: e.target.value })}
                    className="w-full bg-[#080B14] border border-white/5 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#3B82F6] transition-all"
                  >
                    <option value="lead_loss">Perda de Leads / Demora de Resposta</option>
                    <option value="slow_support">Silos e Processo Comercial Fraco</option>
                    <option value="manual_work">Rotinas Manuais / Desorganização</option>
                  </select>
                </div>

                {/* CRM usage */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-[#E2E8F0]/40 uppercase font-bold tracking-wider">ESTADO DE CRM</label>
                  <select
                    value={formData.usoCRM}
                    onChange={(e) => setFormData({ ...formData, usoCRM: e.target.value })}
                    className="w-full bg-[#080B14] border border-white/5 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-[#3B82F6] transition-all"
                  >
                    <option value="nao_tem">Não possuímos CRM ativo</option>
                    <option value="manual">Temos, mas equipe alimenta pouco</option>
                    <option value="excelente">CRM excelente e integrado</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-8 py-3.5 bg-white text-[#050816] font-display font-bold uppercase tracking-wider text-xs rounded-full hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] disabled:opacity-50 disabled:pointer-events-none flex items-center gap-2 cursor-pointer transition-all duration-300 hover:scale-103"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#050816]" />
                      CALCULANDO MATURIDADE...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#050816] fill-current" />
                      COMPUTAR DIAGNÓSTICO
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6 text-left"
          >
            {/* Diagnosis Result Output */}
            <div className="p-6 bg-[#080B14] border border-[#3B82F6]/30 rounded-2xl relative shadow-xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
                <div>
                  <span className="text-[9px] text-[#5DA9FF] font-mono block uppercase tracking-widest font-bold">Relatório Realizado</span>
                  <h4 className="text-xl font-display font-black text-white uppercase tracking-wider mt-0.5">{diagnosticResult.empresa}</h4>
                </div>

                <div className="text-right">
                  <span className="text-[9px] text-[#E2E8F0]/40 font-mono block uppercase tracking-widest font-bold">Índice Operacional F5</span>
                  <span className="text-4xl font-display font-black text-[#5DA9FF]">
                    {diagnosticResult.score}%
                  </span>
                </div>
              </div>

              {/* Inconsistencies Checklist */}
              <div className="mt-6 space-y-3 font-mono">
                <span className="text-[10px] text-zinc-500 uppercase block font-bold tracking-wider">Pontos de Otimização Mapeados:</span>
                {diagnosticResult.leaks.map((leak: string, index: number) => (
                  <div key={index} className="p-3 bg-[#3B82F6]/5 border-l-2 border-[#3B82F6] rounded-xl text-xs text-[#E2E8F0]/80 flex items-start gap-2.5">
                    <span className="text-[#5DA9FF] font-bold">⚡</span>
                    <span>{leak}</span>
                  </div>
                ))}
              </div>

              {/* AI Strategic Advice */}
              <div className="mt-5 p-4 bg-emerald-950/20 border border-emerald-500/25 rounded-xl space-y-1.5 font-mono">
                <div className="flex items-center gap-2 text-emerald-400 text-xs uppercase font-bold tracking-widest">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Prescrição Mitigadora Autônoma:
                </div>
                <p className="text-xs text-emerald-300/80 leading-relaxed font-sans">
                  {diagnosticResult.recommendation}
                </p>
              </div>
            </div>

            {/* Strategist WhatsApp Core call */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-slate-950/60 border border-white/5 rounded-2xl font-mono text-xs text-slate-400">
              <span className="flex items-center gap-2.5 text-[#E2E8F0]/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Agende sua validação com nossa engenharia comercial parceira.
              </span>

              <button
                onClick={shareOnWhatsApp}
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#3B82F6] to-emerald-500 text-white font-display font-bold uppercase tracking-wider text-[11px] rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(93,169,255,0.3)] flex items-center justify-center gap-2 cursor-pointer hover:scale-103"
              >
                <Sparkles className="w-4 h-4 text-white" />
                DETALHAR COM UM ESTRATEGISTA
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
