---
theme: default
title: Argo CD Presentation
highlighter: shiki
transition: slide-left
mdc: true
css: style.css
---

<LangSwitch />

<div class="text-center">

# {{ $t('title') }}

<p class="text-xl opacity-80 mt-4">{{ $t('desc') }}</p>

<p class="text-sm opacity-50 mt-2">{{ $t('subtitle') }}</p>

</div>

---
layout: default
---

<LangSwitch />

# {{ $t('p2_title') }}

<p class="text-base opacity-70 mb-6">{{ $t('p2_lead') }}</p>

<div class="grid grid-cols-2 gap-4">

<div class="border border-gray-300 rounded-lg p-4">
  <div class="font-bold mb-1">😵 {{ $t('p2_item1_title') }}</div>
  <div class="text-sm opacity-70">{{ $t('p2_item1_desc') }}</div>
</div>

<div class="border border-gray-300 rounded-lg p-4">
  <div class="font-bold mb-1">🗂️ {{ $t('p2_item2_title') }}</div>
  <div class="text-sm opacity-70">{{ $t('p2_item2_desc') }}</div>
</div>

<div class="border border-gray-300 rounded-lg p-4">
  <div class="font-bold mb-1">❓ {{ $t('p2_item3_title') }}</div>
  <div class="text-sm opacity-70">{{ $t('p2_item3_desc') }}</div>
</div>

<div class="border border-gray-300 rounded-lg p-4">
  <div class="font-bold mb-1">⏪ {{ $t('p2_item4_title') }}</div>
  <div class="text-sm opacity-70">{{ $t('p2_item4_desc') }}</div>
</div>

</div>

<div class="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 rounded-lg border-l-4 border-yellow-400">
{{ $t('p2_takeaway') }}
</div>

---
layout: default
---

<LangSwitch />

# {{ $t('p3_title') }}

<p class="text-base opacity-70 mb-6">{{ $t('p3_lead') }}</p>

<div class="flex flex-col gap-4">

<div class="flex items-start gap-4 border border-gray-300 rounded-lg p-4">
  <div class="text-2xl">📝</div>
  <div>
    <div class="font-bold">{{ $t('p3_step1') }}</div>
    <div class="text-sm opacity-70">{{ $t('p3_step1_desc') }}</div>
  </div>
</div>

<div class="flex items-start gap-4 border border-gray-300 rounded-lg p-4">
  <div class="text-2xl">📦</div>
  <div>
    <div class="font-bold">{{ $t('p3_step2') }}</div>
    <div class="text-sm opacity-70">{{ $t('p3_step2_desc') }}</div>
  </div>
</div>

<div class="flex items-start gap-4 border border-gray-300 rounded-lg p-4">
  <div class="text-2xl">🔁</div>
  <div>
    <div class="font-bold">{{ $t('p3_step3') }}</div>
    <div class="text-sm opacity-70">{{ $t('p3_step3_desc') }}</div>
  </div>
</div>

</div>

<div class="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 rounded-lg border-l-4 border-yellow-400">
{{ $t('p3_takeaway') }}
</div>

---
layout: default
---

<LangSwitch />

# {{ $t('p4_title') }}

<p class="text-base opacity-70 mb-4">{{ $t('p4_lead') }}</p>

<div class="grid grid-cols-3 gap-4 items-center text-center">

<div class="border-2 border-blue-400 rounded-lg p-4">
  <div class="text-3xl mb-2">📁</div>
  <div class="font-bold">{{ $t('p4_git_label') }}</div>
  <div class="text-xs opacity-70">{{ $t('p4_git_desc') }}</div>
</div>

<div class="border-2 border-purple-400 rounded-lg p-4">
  <div class="text-3xl mb-2">🔄</div>
  <div class="font-bold">{{ $t('p4_argocd_label') }}</div>
  <div class="text-xs opacity-70">{{ $t('p4_argocd_desc') }}</div>
</div>

<div class="border-2 border-green-400 rounded-lg p-4">
  <div class="text-3xl mb-2">☸️</div>
  <div class="font-bold">{{ $t('p4_k8s_label') }}</div>
  <div class="text-xs opacity-70">{{ $t('p4_k8s_desc') }}</div>
</div>

</div>

<div class="mt-6">

```mermaid
flowchart LR
    A[Git Repo<br/>Desired State] -->|watches| B(Argo CD)
    B -->|compares| C[Kubernetes Cluster<br/>Actual State]
    C -.->|reports drift| B
    B -->|auto-sync if different| C
```

</div>

<div class="mt-4 flex gap-6 text-sm">
  <div class="text-green-600 font-semibold">{{ $t('p4_synced') }}</div>
  <div class="text-orange-600 font-semibold">{{ $t('p4_outofsync') }}</div>
</div>

<div class="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 rounded-lg border-l-4 border-yellow-400">
{{ $t('p4_takeaway') }}
</div>

---
layout: default
---

<LangSwitch />

# {{ $t('p5_title') }}

<div class="grid grid-cols-2 gap-4 mt-6">

<div class="border border-gray-300 rounded-lg p-4">
  <div class="font-bold mb-1">{{ $t('p5_b1_title') }}</div>
  <div class="text-sm opacity-70">{{ $t('p5_b1_desc') }}</div>
</div>

<div class="border border-gray-300 rounded-lg p-4">
  <div class="font-bold mb-1">{{ $t('p5_b2_title') }}</div>
  <div class="text-sm opacity-70">{{ $t('p5_b2_desc') }}</div>
</div>

<div class="border border-gray-300 rounded-lg p-4">
  <div class="font-bold mb-1">{{ $t('p5_b3_title') }}</div>
  <div class="text-sm opacity-70">{{ $t('p5_b3_desc') }}</div>
</div>

<div class="border border-gray-300 rounded-lg p-4">
  <div class="font-bold mb-1">{{ $t('p5_b4_title') }}</div>
  <div class="text-sm opacity-70">{{ $t('p5_b4_desc') }}</div>
</div>

</div>

<div class="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900 dark:bg-opacity-20 rounded-lg border-l-4 border-yellow-400">
{{ $t('p5_takeaway') }}
</div>

---
layout: center
class: text-center
---

<LangSwitch />

# {{ $t('p6_title') }}

<div class="text-left max-w-xl mx-auto mt-6">

<div class="flex items-center gap-3 mb-3">
  <div class="text-xl">1️⃣</div>
  <div>{{ $t('p6_s1') }}</div>
</div>

<div class="flex items-center gap-3 mb-3">
  <div class="text-xl">2️⃣</div>
  <div>{{ $t('p6_s2') }}</div>
</div>

<div class="flex items-center gap-3 mb-3">
  <div class="text-xl">3️⃣</div>
  <div>{{ $t('p6_s3') }}</div>
</div>

<div class="flex items-center gap-3 mb-3">
  <div class="text-xl">4️⃣</div>
  <div>{{ $t('p6_s4') }}</div>
</div>

</div>

<div class="mt-10 text-lg font-semibold">{{ $t('p6_thanks') }}</div>
<div class="mt-2 text-sm opacity-60" v-html="$t('p6_resources')"></div>
<div class="mt-2 text-sm opacity-60" v-html="$t('p6_slides')"></div>
