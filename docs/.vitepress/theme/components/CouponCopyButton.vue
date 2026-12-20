<script setup lang="ts">
import { ref } from 'vue';

const props = withDefaults(
  defineProps<{
    code: string;
    label?: string;
  }>(),
  {
    label: '复制优惠码',
  },
);

const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | null = null;

async function copyCode() {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(props.code);
    } else if (typeof document !== 'undefined') {
      const ta = document.createElement('textarea');
      ta.value = props.code;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    copied.value = true;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      copied.value = false;
    }, 2000);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <button
    type="button"
    class="ct-coupon-btn"
    :class="{ 'is-copied': copied }"
    :aria-label="`复制优惠码 ${code}`"
    @click="copyCode"
  >
    <span class="ct-coupon-code ct-mono">{{ code }}</span>
    <span class="ct-coupon-action">{{ copied ? '已复制' : label }}</span>
  </button>
</template>

<style scoped>
.ct-coupon-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 6px 12px;
  border-radius: 10px;
  border: 1px dashed var(--ct-accent);
  background: var(--ct-accent-soft);
  color: var(--ct-ink-primary);
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  transition: transform 0.12s ease, background-color 0.15s ease, border-color 0.15s ease;
}

.ct-coupon-btn:hover {
  border-style: solid;
  transform: translateY(-1px);
}

.ct-coupon-btn:active {
  transform: translateY(1px);
}

.ct-coupon-btn.is-copied {
  background: var(--ct-bg-screen);
  border-color: var(--ct-bg-screen);
  color: var(--ct-apricot);
}

.ct-coupon-code {
  font-size: 13.5px;
  letter-spacing: 0.04em;
}

.ct-coupon-action {
  font-size: 12px;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--ct-bg-surface);
  color: var(--ct-accent-deep);
}

.ct-coupon-btn.is-copied .ct-coupon-action {
  background: rgba(255, 212, 119, 0.18);
  color: var(--ct-apricot);
}
</style>
