<template>
  <div>
    <div class="range-row">
      <div class="range-toggle"><h2 class="on">Total</h2></div>
    </div>
    <div class="net-tiles">
      <div class="net-tile">
        <span class="lb">Transactions</span>
        <span class="vl">{{ fmtNum(totals.transactions) }}</span>
        <span class="dl">across {{ epochs.length }} epochs</span>
      </div>
      <div class="net-tile">
        <span class="lb">Gas burned</span>
        <span class="vl">{{ fmtIota(totals.gasBurned) }}</span>
        <span class="dl">cumulative</span>
      </div>
      <div class="net-tile">
        <span class="lb">Storage fund</span>
        <span class="vl">{{ fmtIota(totals.storageFund) }}</span>
        <span class="dl">latest epoch</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { fmtIota, fmtNum } from '~/utils/format'

const props = defineProps<{
  epochs: { epochTransactions: number; epochGasBurned: number; storageFundTotal: number }[]
}>()

const totals = computed(() => ({
  transactions: props.epochs.reduce((s, e) => s + (e.epochTransactions ?? 0), 0),
  gasBurned: props.epochs.reduce((s, e) => s + (e.epochGasBurned ?? 0), 0),
  storageFund: props.epochs.at(-1)?.storageFundTotal ?? 0,
}))
</script>

<style scoped>
.net-tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin-bottom: 18px;
}
.net-tile {
  border: 1px solid var(--border, #1C2740);
  border-radius: 12px;
  padding: 16px 18px;
  background: var(--surface, #111A2B);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.net-tile .lb {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-mute, #94a3b8);
}
.net-tile .vl {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 22px;
  color: var(--text, #F1F5F9);
  font-weight: 600;
}
.net-tile .dl {
  font-size: 11px;
  color: var(--text-mute, #94a3b8);
}
</style>
