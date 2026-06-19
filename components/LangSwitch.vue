<template>
  <div
    @click="$i18n.locale = $i18n.locale === 'zh' ? 'en' : 'zh'"
    class="lang-switch-btn"
  >
    {{ $t('btn') }}
  </div>
</template>

<style scoped>
.lang-switch-btn {
  position: fixed;
  top: 1.2rem;
  right: 1.5rem;
  z-index: 100;
  cursor: pointer;
  padding: 0.4rem 0.9rem;
  font-size: 0.8rem;
  background-color: #4b5563;
  color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  transition: background-color 0.2s ease;
  user-select: none;
}

.lang-switch-btn:hover {
  background-color: #374151;
}
</style>
