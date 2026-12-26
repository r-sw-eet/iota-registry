<template>
  <span class="new-badge" :title="`Found in the last ${NEW_DAYS} days`">New</span>
</template>

<script setup lang="ts">
import { NEW_DAYS } from '~/utils/isNew'
</script>

<style scoped>
.new-badge {
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  border: 1px solid currentColor;
  border-radius: 999px;
  color: var(--accent, #F5B041);
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 10px;
  font-weight: 600;
  line-height: 1.4;
  text-transform: uppercase;
  vertical-align: middle;
  white-space: nowrap;
}
</style>
