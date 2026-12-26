<template>
  <div>
    <div class="range-row">
      <div class="range-toggle" role="group" aria-label="Chart time range">
        <button
          v-for="r in EPOCH_RANGES"
          :key="r.key"
          type="button"
          :class="{ on: range === r.key }"
          :title="r.title"
          :aria-label="r.title"
          :aria-pressed="range === r.key"
          @click="range = r.key"
        >{{ r.label }}</button>
      </div>
    </div>

    <div class="net-grid">
      <div v-for="c in charts" :key="c.title" class="net-card">
        <div class="net-card-head">
          <h3>{{ c.title }}</h3>
          <span class="hint">LAST {{ visible.length }} EPOCHS{{ c.unit }}</span>
        </div>
        <ChartsAreaChart :data="c.values" :x-labels="labels" :label="c.label" :height="220" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { EPOCH_RANGES, sliceEpochRange, type EpochRangeKey } from '~/utils/epochRange'

type ChartEpoch = {
  epoch: number
  epochTransactions: number
  epochGasBurned: number
  storageFundTotal: number
}

const props = defineProps<{ epochs: ChartEpoch[] }>()

// Shared state, so the choice survives a switch to another tab and back.
const range = useState<EpochRangeKey>('network-epoch-range', () => '30d')

const visible = computed(() => sliceEpochRange(props.epochs, range.value))
const labels = computed(() => visible.value.map(e => `E${e.epoch}`))
const charts = computed(() => [
  { title: 'Transactions per epoch', label: 'Txs / epoch', unit: '', values: visible.value.map(e => e.epochTransactions ?? 0) },
  { title: 'Gas burned per epoch', label: 'Gas burned (IOTA)', unit: ' · IOTA', values: visible.value.map(e => e.epochGasBurned ?? 0) },
  { title: 'Storage fund total', label: 'Storage fund (IOTA)', unit: ' · IOTA', values: visible.value.map(e => e.storageFundTotal ?? 0) },
])
</script>

<style scoped>
.net-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr));
  gap: 14px;
}
.net-card {
  border: 1px solid var(--border, #1C2740);
  border-radius: 12px;
  padding: 16px;
  background: var(--surface, #111A2B);
}
.net-card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 8px;
}
.net-card-head h3 {
  font-family: var(--font-serif, 'Instrument Sans', sans-serif);
  font-size: 14px;
  margin: 0;
  color: var(--text, #F1F5F9);
  font-weight: 500;
}
.net-card-head .hint {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 9px;
  letter-spacing: 0.1em;
  color: var(--text-mute, #94a3b8);
}
</style>
