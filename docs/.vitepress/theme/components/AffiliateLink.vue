<script setup lang="ts">
import { computed } from 'vue';
import { AFFILIATE_LINKS } from '@data/affiliate';

const props = withDefaults(
  defineProps<{
    brandId: string;
    label?: string;
    variant?: 'primary' | 'secondary' | 'dark' | 'inline';
    size?: 'md' | 'sm';
  }>(),
  {
    label: '前往官网',
    variant: 'primary',
    size: 'md',
  },
);

const entry = computed(() => AFFILIATE_LINKS[props.brandId]);

const classes = computed(() => {
  if (props.variant === 'inline') return 'ct-aff-inline';
  const v =
    props.variant === 'primary'
      ? 'ct-btn ct-btn-primary'
      : props.variant === 'dark'
        ? 'ct-btn ct-btn-dark'
        : 'ct-btn ct-btn-secondary';
  return props.size === 'sm' ? `${v} ct-btn-sm` : v;
});
</script>

<template>
  <a
    v-if="entry"
    :href="entry.url"
    target="_blank"
    rel="sponsored nofollow noopener noreferrer"
    :class="classes"
    :data-affiliate-brand="entry.brandId"
  >
    <slot>{{ label }}</slot>
  </a>
</template>

<style scoped>
.ct-aff-inline {
  color: var(--ct-accent-deep);
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
