<script setup lang="ts">
/*
 * The chip values to bet with, as a radio group of MBetChip. Values over the balance dim out.
 */
import { MBetChip } from '@m3ui-vue/m3ui-vue'
import { CHIP_VALUES, useCasino } from '../useCasino'

withDefaults(defineProps<{ size?: number }>(), { size: 48 })
const { chip, balance } = useCasino()
</script>

<template>
  <div role="radiogroup" aria-label="Chip value" class="flex flex-wrap items-center justify-center gap-2 pt-1.5">
    <MBetChip
      v-for="v in CHIP_VALUES"
      :key="v"
      :value="v"
      :size="size"
      :selected="chip === v"
      :disabled="v > balance"
      role="radio"
      :aria-checked="chip === v"
      @click="chip = v"
    />
  </div>
</template>
