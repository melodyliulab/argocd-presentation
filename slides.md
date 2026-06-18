---
theme: default
title: Argo CD Presentation
---

# {{ $t('cover.title') }}

{{ $t('cover.subtitle') }}

<div class="mt-6 text-sm opacity-80">{{ $t('cover.note') }}</div>

<br><br>

<div @click="$i18n.locale = $i18n.locale === 'zh' ? 'en' : 'zh'" class="cursor-pointer inline-block px-4 py-2 mt-4 bg-gray-500 text-white rounded shadow hover:bg-gray-600 transition-all">
  {{ $t('btn') }}
</div>

---

# {{ $t('problem.title') }}

- {{ $t('problem.b1') }}
- {{ $t('problem.b2') }}
- {{ $t('problem.b3') }}

---

# {{ $t('gitops.title') }}

{{ $t('gitops.p1') }}

{{ $t('gitops.p2') }}

{{ $t('gitops.p3') }}

---

# {{ $t('how.title') }}

1. {{ $t('how.step1') }}
2. {{ $t('how.step2') }}
3. {{ $t('how.step3') }}

---

# {{ $t('why.title') }}

- {{ $t('why.b1') }}
- {{ $t('why.b2') }}
- {{ $t('why.b3') }}
- {{ $t('why.b4') }}

---

# {{ $t('workflow.title') }}

{{ $t('workflow.p1') }}

{{ $t('workflow.p2') }}

---

# {{ $t('links.title') }}

- [Argo CD GitHub](https://github.com/argoproj/argo-cd)
- [This presentation repo](https://github.com/melodyliulab/argocd-presentation)
- [Argo CD Docs](https://argo-cd.readthedocs.io/)