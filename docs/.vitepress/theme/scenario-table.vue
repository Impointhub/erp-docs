<script setup lang="ts">
withDefaults(
  defineProps<{ scenarioTitle?: string; referenceTitle?: string }>(),
  { scenarioTitle: 'Scenario', referenceTitle: 'Reference / Mockup' },
)
</script>

<template>
  <table class="scenario-table">
    <thead>
      <tr>
        <th>{{ scenarioTitle }}</th>
        <th>{{ referenceTitle }}</th>
      </tr>
    </thead>
    <tbody>
      <slot />
    </tbody>
  </table>
</template>