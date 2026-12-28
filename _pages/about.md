---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

{% include about-homepage-header.html %}

Hi, There! I am an undergraduate student at Harbin Institute of Technology (Shenzhen). 

I am currently diving into **world models and embodied AI**, aiming to help build more intelligent and capable robotic systems.

# <i class="fas fa-newspaper section-icon" aria-hidden="true"></i> News

<section class="profile-list-section profile-list-section--news" aria-label="Latest news">
  <ul class="profile-list">
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2026-12">2026.12</time>
      <span class="profile-list__content">
        <span class="profile-list__title">🤖 I joined <strong>AGIBOT</strong>’s Interaction Center as an intern!</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2026-12">2026.12</time>
      <span class="profile-list__content">
        <span class="profile-list__title">🎉 One paper accepted by <strong>IEEE T-PAMI</strong></span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2026-12">2026.12</time>
      <span class="profile-list__content">
        <span class="profile-list__title">🎉 Two papers accepted by <strong>ICLR 2027</strong></span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2026-10">2026.10</time>
      <span class="profile-list__content">
        <span class="profile-list__title">🎓 I'll join <strong>HKUST ECE</strong> as a PhD student in 2027!</span>
        <span class="profile-list__meta">Hong Kong University of Science and Technology</span>
      </span>
    </li>
  <li class="profile-list__item">
      <time class="profile-list__date" datetime="2026-09">2026.09</time>
      <span class="profile-list__content">
        <span class="profile-list__title">🎉 One paper accepted by <strong>NeurIPS 2026</strong></span>
        <span class="profile-list__meta">NeurIPS 2026</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2026-05">2026.05</time>
      <span class="profile-list__content">
        <span class="profile-list__title">🎉 Two papers accepted by <strong>ICML 2026</strong></span>
        <span class="profile-list__meta">ICML 2026</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2026-02">2026.02</time>
      <span class="profile-list__content">
        <span class="profile-list__title">🎉 Two papers accepted by <strong>CVPR 2026</strong></span>
        <span class="profile-list__meta">CVPR 2026 Findings</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2025-11">2025.11</time>
      <span class="profile-list__content">
        <span class="profile-list__title">🏆 I was named one of <strong>HITSZ's Top Ten Outstanding College Students</strong>!</span>
        <span class="profile-list__meta">Harbin Institute of Technology (Shenzhen)</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2024-10">2024.10</time>
      <span class="profile-list__content">
        <span class="profile-list__title">🏅 I received the <strong>Chinese National Scholarship</strong>!</span>
        <span class="profile-list__meta">Scholarship</span>
      </span>
    </li>
  </ul>
</section>

# <i class="fas fa-briefcase section-icon" aria-hidden="true"></i> Experience

<div class="experience-container">
  <div class="experience-card">
    <div class="experience-school">
      <img src="/images/agibot.png" alt="" class="experience-logo">
      <span>AGIBOT</span>
    </div>
    <div class="experience-info">
      <em><time datetime="2026-12">Dec 2026</time> – Present</em><br>
      Intern<br>
      Interaction Center
    </div>
  </div>
  <div class="experience-card">
    <div class="experience-school">
      <img src="/images/hkust.png" alt="" class="experience-logo">
      <abbr title="Hong Kong University of Science and Technology">HKUST</abbr>
    </div>
    <div class="experience-info">
      <em>Apr 2026 – Present</em><br>
      Visiting Student<br>
      Advisor: <a href="https://cse.hkust.edu.hk/~songguo/"><em>Prof. Song Guo</em></a>
    </div>
  </div>
  <div class="experience-card">
    <div class="experience-school">
      <img src="/images/thu.png" alt="" class="experience-logo">
      <abbr title="Tsinghua University">THU</abbr>
    </div>
    <div class="experience-info">
      <em>Nov 2025 – Apr 2026</em><br>
      Research Intern<br>
      Advisor: <a href="https://mmlab-sigs.github.io/groups/zwang/"><em>Prof. Zhi Wang</em></a>
    </div>
  </div>
  <div class="experience-card">
    <div class="experience-school">
      <img src="/images/hit.png" alt="" class="experience-logo">
      <abbr title="Harbin Institute of Technology (Shenzhen)">HITSZ</abbr>
    </div>
    <div class="experience-info">
      <em>Mar 2025 – Apr 2026</em><br>
      Research Intern<br>
      Advisor: <a href="https://homepage.hit.edu.cn/yangshuohit"><em>Prof. Shuo Yang</em></a>
    </div>
  </div>
</div>

# <i class="fas fa-book-open section-icon" aria-hidden="true"></i> Publications

{% include publications.html %}

# <i class="fas fa-award section-icon" aria-hidden="true"></i> Honors and Awards

<section class="profile-list-section profile-list-section--awards" aria-label="Awards">
  <ul class="profile-list">
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2025">2025</time>
      <span class="profile-list__content">
        <span class="profile-list__title">Top Ten Outstanding College Students of HITSZ</span>
        <span class="profile-list__meta">Harbin Institute of Technology (Shenzhen)</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2025">2025</time>
      <span class="profile-list__content">
        <span class="profile-list__title">National Second Prize, Global Campus AI Algorithm Elite Competition</span>
        <span class="profile-list__meta">Competition Award</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2025">2025</time>
      <span class="profile-list__content">
        <span class="profile-list__title">First Prize Scholarship</span>
        <span class="profile-list__meta">Harbin Institute of Technology (Shenzhen)</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2024">2024</time>
      <span class="profile-list__content">
        <span class="profile-list__title">Chinese National Scholarship</span>
        <span class="profile-list__meta">Scholarship</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2024">2024</time>
      <span class="profile-list__content">
        <span class="profile-list__title">First Prize Scholarship</span>
        <span class="profile-list__meta">Harbin Institute of Technology (Shenzhen)</span>
      </span>
    </li>
    <li class="profile-list__item">
      <time class="profile-list__date" datetime="2024">2024</time>
      <span class="profile-list__content">
        <span class="profile-list__title">Finalist Award, Mathematical Contest in Modeling (MCM)</span>
        <span class="profile-list__meta">Competition Award</span>
      </span>
    </li>
  </ul>
</section>

<!-- # <i class="fas fa-microscope section-icon" aria-hidden="true"></i> Research Project
<div class="project-list">
  <div class="project-item">
    <div class="project-period">May 2025 - Nov 2025</div>
    <div class="project-title">Task-Interfering Layer Optimization for Test-Time Adaptation of Multimodal Large Language Models</div>
    <div class="project-role">Leader</div>
  </div>
  <div class="project-item">
    <div class="project-period">Nov 2025 - Jan 2026</div>
    <div class="project-title">Correcting Visual Blur Induced by Attention Distraction to Reduce Hallucinations: Algorithm and Theory</div>
    <div class="project-role">Leader</div>
  </div>
  <div class="project-item">
    <div class="project-period">Jan 2025 - Jun 2025</div>
    <div class="project-title">Adaptive Disentangled Representation Learning for Incomplete Multi-View Multi-Label Classification</div>
    <div class="project-role">Leader</div>
  </div>
  <div class="project-item">
    <div class="project-period">Aug 2025 - Nov 2025</div>
    <div class="project-title">CoDiRe: Collaborative Test-Time Distillation for Robust Domain Generalization</div>
    <div class="project-role">Core Member</div>
  </div>
  <div class="project-item">
    <div class="project-period">Nov 2025 - Jan 2026</div>
    <div class="project-title">Von Mises-Fisher Mixture Model with Dynamic Shrinkage for Realistic Test-Time Transduction</div>
    <div class="project-role">Core Member</div>
  </div>
  <div class="project-item">
    <div class="project-period">Feb 2026 - Apr 2026</div>
    <div class="project-title">TouchAnything: Dataset and Framework for Bimanual Tactile Estimation from Egocentric Video</div>
    <div class="project-role">Core Member</div>
  </div>
  <div class="project-item">
    <div class="project-period">Aug 2025 - Jan 2026</div>
    <div class="project-title">Multimodal Large Language Models for Industrial Quality Inspection</div>
    <div class="project-role">Core Member</div>
  </div>
  <div class="project-item">
    <div class="project-period">Dec 2024 - Nov 2025</div>
    <div class="project-title">AI-Powered Microscopic Parasite Recognition and Extraction System</div>
    <div class="project-role">Core Member</div>
  </div>
  <div class="project-item">
    <div class="project-period">Sep 2025 - Dec 2025</div>
    <div class="project-title">Deterministic Transition State Prediction via Flow Matching and Equivariant Geometric Learning</div>
    <div class="project-role">Core Developer</div>
  </div>
</div> -->

# <i class="fas fa-graduation-cap section-icon" aria-hidden="true"></i> Educations
<div class="resume-list resume-list--education">
  <div class="resume-item">
    <div class="resume-logo resume-logo--education">
      <img src="/images/hkust.png" alt="HKUST logo" class="resume-logo__image">
    </div>
    <div class="resume-content">
      <div class="resume-title"><strong>Hong Kong University of Science and Technology</strong></div>
      <div class="resume-detail">PhD in Electronic and Computer Engineering (ECE)</div>
      <div class="resume-detail">Supervised by <a href="https://cse.hkust.edu.hk/~songguo/"><em>Prof. Song Guo</em></a></div>
      <div class="resume-period">2027 - 2031 (Expected)</div>
    </div>
  </div>
  <div class="resume-item">
    <div class="resume-logo resume-logo--education">
      <img src="/images/hit.png" alt="Harbin Institute of Technology logo" class="resume-logo__image">
    </div>
    <div class="resume-content">
      <div class="resume-title"><strong>Harbin Institute of Technology (Shenzhen)</strong></div>
      <div class="resume-detail">Bachelor of Engineering in Automation</div>
      <div class="resume-period">2023 - 2027</div>
    </div>
  </div>
</div>

<h1 id="-academic-service">
  <i class="fas fa-clipboard-list section-icon" aria-hidden="true"></i>
  Academic Service
</h1>

<dl class="academic-service">
  <dt>Conference Reviewer</dt>
  <dd>ICLR 2027, CVPR 2027</dd>
</dl>

# <i class="fas fa-pen-nib section-icon" aria-hidden="true"></i> Blog

<article>
  <a class="blog-card" href="https://mikuz12.github.io/gpr-trilemma/" aria-labelledby="gpr-trilemma-title">
    <div class="blog-card__copy">
      <h2 id="gpr-trilemma-title">The Embodied Intelligence Trilemma</h2>
      <p class="blog-card__subtitle">From Foundation Models to Foundation Systems</p>
      <p class="blog-card__summary">An interactive perspective on the trade-offs between generalization, precision, and reactivity in embodied AI.</p>
      <span class="blog-card__action">Read article <i class="fas fa-arrow-right" aria-hidden="true"></i></span>
    </div>
    <img class="blog-card__cover" src="{{ '/images/gpr-trilemma-cover.webp' | relative_url }}" alt="" width="720" height="424" loading="lazy">
  </a>
</article>
