/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GargonItem {
  id: string;
  name: string;
  status: 'critical' | 'scanning' | 'resolved';
  category: 'vendas' | 'marketing' | 'atendimento' | 'gestao' | 'processos';
  metricImpact: string;
  mitigation: string;
}

export interface OperationalMetric {
  title: string;
  value: number;
  unit: string;
  status: 'critical' | 'stable' | 'optimal';
  history: number[];
}

export interface EcosystemNode {
  id: string;
  label: string;
  description: string;
  details: string;
  glowColor: string;
  metricBoost: string;
}
