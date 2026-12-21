import type { Key } from '@/i18n/translate';
type InsightKey = Extract<Key, `insights.${string}`>;
export const projectInsights: Record<string, { context: InsightKey; focus: InsightKey[] }> = {
  Skattebasserne: {
    context: 'insights.taxContext',
    focus: ['insights.taxFocus1', 'insights.taxFocus2', 'insights.taxFocus3'],
  },
  Locals: {
    context: 'insights.localsContext',
    focus: ['insights.localsFocus1', 'insights.localsFocus2', 'insights.localsFocus3'],
  },
  awamo360: {
    context: 'insights.awamoContext',
    focus: ['insights.awamoFocus1', 'insights.awamoFocus2', 'insights.awamoFocus3'],
  },
  'Formula.Monks Topology': {
    context: 'insights.topologyContext',
    focus: ['insights.topologyFocus1', 'insights.topologyFocus2', 'insights.topologyFocus3'],
  },
  'Traccar SaaS': {
    context: 'insights.traccarContext',
    focus: ['insights.traccarFocus1', 'insights.traccarFocus2', 'insights.traccarFocus3'],
  },
  'Sliding Tiles': {
    context: 'insights.tilesContext',
    focus: ['insights.tilesFocus1', 'insights.tilesFocus2', 'insights.tilesFocus3'],
  },
  'Airtable Client': {
    context: 'insights.airtableContext',
    focus: ['insights.airtableFocus1', 'insights.airtableFocus2', 'insights.airtableFocus3'],
  },
  'Dubai Chamber Match': {
    context: 'insights.dubaiContext',
    focus: ['insights.dubaiFocus1', 'insights.dubaiFocus2', 'insights.dubaiFocus3'],
  },
  PIMIS: {
    context: 'insights.pimisContext',
    focus: ['insights.pimisFocus1', 'insights.pimisFocus2', 'insights.pimisFocus3'],
  },
  'PayWay Express': {
    context: 'insights.paywayContext',
    focus: ['insights.paywayFocus1', 'insights.paywayFocus2', 'insights.paywayFocus3'],
  },
};
