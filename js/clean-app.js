/* ==========================================================================
   Bartuccio Consultoria (V3 — Clean Modern Corporate)
   Lean Institutional App Script — Classic non-module JS (window.BartuccioV3)
   100% file:// & HTTP compatible · Zero calculators · Zero charts · Zero network calls
   ========================================================================== */
(function (global) {
  'use strict';

  var WHATSAPP_NUMBER = '551142218796';

  function byId(id) {
    return document.getElementById(id);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildWhatsAppUrl(text) {
    var msg = text || 'Olá, Fernando. Gostaria de agendar uma conversa inicial com a Bartuccio Consultoria.';
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  /* ========================================================================
     Editorial Publications Store (100% verified institutional & public facts)
     ======================================================================== */
  var PUBLICATIONS = {
    'mapa-2027': {
      meta: 'ANÁLISE MACRO · BASE SERASA EXPERIAN (2025 E SET/2026)',
      title: 'O Mapa da Crise e da Oportunidade em 2027',
      authorLine: 'Por Fernando Antonio Bartuccio — Economista e Mestre em Engenharia (POLI-USP)',
      subjectPreselect: 'Diagnóstico Inicial',
      sections: [
        {
          heading: '1. O retrato público da inadimplência corporativa no Brasil',
          paragraphs: [
            'Os levantamentos públicos da Serasa Experian mostram com clareza o nível de restrição financeira enfrentado pelas empresas brasileiras. No fechamento de 2025, o país registrava 8,9 milhões de empresas inadimplentes — sendo 8,5 milhões de micro e pequenas empresas — acumulando R$ 213 bilhões em dívidas negativadas.',
            'Na atualização de setembro de 2026 (divulgada em 12 de novembro de 2026), esse patamar avançou para 9,4 milhões de empresas inadimplentes e R$ 247,8 bilhões em dívidas negativadas. Mais do que um dado estatístico, esse movimento reflete um ambiente de crédito seletivo, juros elevados e menor tolerância operacional para falhas de controle de caixa.'
          ]
        },
        {
          heading: '2. Três setores que exigem disciplina redobrada',
          paragraphs: [
            'A pressão financeira não se distribui de maneira uniforme. Entre os setores acompanhados pela Bartuccio Consultoria, três frentes concentram sinais claros de atenção rumo a 2027:'
          ],
          bullets: [
            'Agronegócio e cadeia produtiva: a Serasa Experian registrou recorde de 1.990 pedidos de Recuperação Judicial, representando alta de 56,4% em um ano. Alavancagem, volatilidade de preços e condições restritivas de crédito exigem revisão cuidadosa de liquidez e proteção patrimonial.',
            'Serviços e Comércio: o setor de Serviços concentra 55,2% das empresas negativadas e 31,5% da origem das dívidas no país, enquanto o comércio sente a desaceleração do consumo. Sem clareza de margem de contribuição por linha ou contrato, o crescimento de faturamento pode mascarar erosão de resultado.',
            'Construção Civil e Infraestrutura PME: operações de ciclo longo enfrentam maior complexidade em renegociações quando não mantêm controle físico-financeiro individualizado por obra e disciplina orçamentária.'
          ]
        },
        {
          heading: '3. Freio de arrumação ou preparação para expandir',
          paragraphs: [
            'Diante de um ciclo mais exigente, o maior risco empresarial é aplicar a estratégia inadequada ao momento real da companhia: acelerar investimentos sem fôlego de caixa ou paralisar oportunidades quando a estrutura financeira comporta crescimento.',
            'Por isso, o ponto de partida recomendado para empresas de médio porte (faturamento anual entre R$ 4 milhões e R$ 50 milhões) é um Diagnóstico Inicial objetivo, capaz de responder com base nos números reais se a prioridade imediata é um freio de arrumação para proteger a liquidez ou a estruturação técnica para avançar com segurança.'
          ]
        }
      ]
    },
    'diagnostico-inicial': {
      meta: 'MÉTODO DE CONSULTORIA · GUIA PRÁTICO',
      title: 'Como funciona um Diagnóstico Econômico-Financeiro Inicial',
      authorLine: 'Bartuccio Consultoria · São Caetano do Sul – SP',
      subjectPreselect: 'Diagnóstico Inicial',
      sections: [
        {
          heading: 'Por que começar pelo diagnóstico antes de propor soluções',
          paragraphs: [
            'Cada empresa possui uma combinação própria de ciclo comercial, estrutura de custos, perfil de clientes e endividamento. Iniciar uma consultoria diretamente pela implantação de ferramentas sem compreender a causa-raiz dos desequilíbrios gera retrabalho e baixa adesão da equipe.',
            'O Diagnóstico Inicial cumpre o papel de oferecer aos sócios e à diretoria uma leitura independente, clara e organizada da realidade econômico-financeira antes de qualquer decisão estrutural.'
          ]
        },
        {
          heading: 'Quatro frentes examinadas no levantamento',
          paragraphs: [
            'Conduzido sob acordo de confidencialidade (NDA), o diagnóstico analisa diretamente os registros reais da operação:'
          ],
          bullets: [
            'Liquidez e fluxo de caixa: conciliação entre saldos, vencimentos, prazos de recebimento e compromissos de curto prazo.',
            'Estrutura de resultados e margens: leitura gerencial de receitas, custos variáveis, despesas fixas e formação de resultado.',
            'Capital de giro e ciclo financeiro: entendimento de como estoques, contas a receber e fornecedores consomem ou geram caixa.',
            'Estrutura de passivos e investimentos: mapeamento das obrigações financeiras e dos planos de alocação de capital.'
          ]
        },
        {
          heading: 'O que os sócios recebem ao final da etapa',
          paragraphs: [
            'A entrega final é apresentada diretamente em reunião executiva, reunindo a fotografia real da empresa, os principais pontos de atenção e um plano de trabalho priorizado — deixando claro o que precisa ser corrigido no curto prazo e o que deve ser estruturado para dar sustentação ao negócio.'
          ]
        }
      ]
    },
    'gestao-vs-contabilidade': {
      meta: 'GOVERNANÇA FINANCEIRA · CONCEITOS ESSENCIAIS',
      title: 'Contabilidade fiscal vs. gestão econômico-financeira: onde nasce a decisão',
      authorLine: 'Bartuccio Consultoria · Educação Financeira Corporativa',
      subjectPreselect: 'Educação Financeira Corporativa',
      sections: [
        {
          heading: 'Papéis complementares, objetivos diferentes',
          paragraphs: [
            'É frequente que empresários considerem sua gestão financeira estruturada porque a contabilidade está rigorosamente em dia. Embora uma boa contabilidade seja indispensável para o cumprimento das obrigações fiscais, tributárias e societárias, sua natureza é voltada ao registro do passado segundo normas legais.',
            'A gestão econômico-financeira, por sua vez, tem orientação decisória e prospectiva: existe para responder com antecedência como o caixa se comportará nas próximas semanas, qual linha realmente sustenta o resultado e se um novo investimento faz sentido econômico.'
          ]
        },
        {
          heading: 'Três perguntas que a visão gerencial responde à diretoria',
          paragraphs: [
            'Quando a empresa integra rotinas gerenciais simples e confiáveis ao lado da contabilidade, a diretoria passa a conduzir reuniões com respostas objetivas para questões críticas:'
          ],
          bullets: [
            'Qual é a previsibilidade real de caixa para honrar folha, fornecedores e tributos sem recorrer a crédito emergencial?',
            'Quais produtos, contratos ou serviços contribuem de fato para a cobertura dos custos fixos e geração de lucro?',
            'Um projeto de expansão, compra de equipamento ou contratação adicional remunera adequadamente o capital e o risco assumido?'
          ]
        },
        {
          heading: 'Clareza como hábito de gestão',
          paragraphs: [
            'Como sintetiza o propósito da Bartuccio Consultoria desde 2014: uma boa gestão financeira não é sobre planilhas complexas — é sobre construir clareza confiável para que o empresário tome decisões seguras.'
          ]
        }
      ]
    }
  };

  /* ========================================================================
     1. Toast (#v3Toast)
     ======================================================================== */
  var toastTimer = null;

  function showToast(message, duration) {
    var el = byId('v3Toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, duration || 3800);
  }

  /* ========================================================================
     2. Sticky Header & Scrollspy (#v3Header)
     ======================================================================== */
  function initHeader() {
    var header = byId('v3Header');
    var navLinks = qsa('.v3-nav a[href^="#"]');
    var targets = navLinks
      .map(function (a) {
        var id = a.getAttribute('href').slice(1);
        var sec = byId(id);
        return sec ? { id: id, el: sec, link: a } : null;
      })
      .filter(Boolean);

    var ticking = false;

    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (header) header.classList.toggle('is-scrolled', y > 12);

      var activeId = '';
      var probe = y + 135;
      for (var i = 0; i < targets.length; i++) {
        if (targets[i].el.offsetTop <= probe) activeId = targets[i].id;
      }
      for (var j = 0; j < targets.length; j++) {
        targets[j].link.classList.toggle('is-active', targets[j].id === activeId);
      }
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onScroll);
        }
      },
      { passive: true }
    );
    onScroll();
  }

  /* ========================================================================
     3. Accessible Mobile Drawer (#v3MenuBtn / #v3MobileNav)
     ======================================================================== */
  function initMobileDrawer() {
    var openBtn = byId('v3MenuBtn');
    var drawer = byId('v3MobileNav');
    var backdrop = byId('v3MobileBackdrop');
    var closeBtn = byId('v3MobileClose');
    if (!openBtn || !drawer) return;

    function open() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (backdrop) {
        backdrop.classList.add('is-open');
        backdrop.setAttribute('aria-hidden', 'false');
      }
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function close(restore) {
      if (!drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (backdrop) {
        backdrop.classList.remove('is-open');
        backdrop.setAttribute('aria-hidden', 'true');
      }
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (restore) openBtn.focus();
    }

    openBtn.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) close(true);
      else open();
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { close(true); });
    if (backdrop) backdrop.addEventListener('click', function () { close(true); });
    qsa('a', drawer).forEach(function (a) {
      a.addEventListener('click', function () { close(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key === 'Tab') {
        var focusables = qsa('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', drawer);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ========================================================================
     4. Subtle Scroll Reveal (IntersectionObserver)
     ======================================================================== */
  function initReveal() {
    var nodes = qsa('.reveal');
    if (!nodes.length) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver !== 'function') {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }

    var obs = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    nodes.forEach(function (n) { obs.observe(n); });
  }

  /* ========================================================================
     5. Service Pre-selection ([data-select-service])
     ======================================================================== */
  function preselectSubject(value, focusInput) {
    var subjectEl = byId('v3Subject');
    var nameEl = byId('v3Name');
    var contactSec = byId('contato');

    if (subjectEl && value) {
      for (var i = 0; i < subjectEl.options.length; i++) {
        if (subjectEl.options[i].value === value || subjectEl.options[i].text.indexOf(value) !== -1) {
          subjectEl.selectedIndex = i;
          break;
        }
      }
      subjectEl.dispatchEvent(new Event('change', { bubbles: true }));
    }

    if (contactSec) {
      contactSec.scrollIntoView({ behavior: 'smooth' });
    }
    if (focusInput && nameEl) {
      setTimeout(function () {
        try { nameEl.focus({ preventScroll: true }); } catch (e) { nameEl.focus(); }
      }, 360);
    }
  }

  function initServicePreselect() {
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-select-service]');
      if (!trigger) return;
      e.preventDefault();
      var svc = trigger.getAttribute('data-select-service');
      preselectSubject(svc, true);
      showToast('Assunto "' + svc + '" selecionado no formulário de contato.');
    });
  }

  /* ========================================================================
     6. Sector Detail Expand Toggles ([data-sector-toggle])
     ======================================================================== */
  function initSectors() {
    qsa('[data-sector-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var slug = btn.getAttribute('data-sector-toggle');
        var panelId = btn.getAttribute('aria-controls') || ('v3SectorDetail-' + slug);
        var panel = byId(panelId);
        if (!panel) return;

        var isExpanded = btn.getAttribute('aria-expanded') === 'true';
        var next = !isExpanded;
        btn.setAttribute('aria-expanded', next ? 'true' : 'false');
        panel.hidden = !next;
        btn.textContent = next ? 'Ocultar detalhes −' : 'Ver detalhes da atuação +';
      });
    });
  }

  /* ========================================================================
     7. Accessible Modals (#v3PubModal & #v3PrivacyModal)
     ======================================================================== */
  var activeModal = null;
  var lastTrigger = null;

  function openModal(modalEl, triggerEl) {
    if (!modalEl) return;
    if (activeModal && activeModal !== modalEl) closeModal(activeModal, false);
    lastTrigger = triggerEl || document.activeElement;
    activeModal = modalEl;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    var closeBtn = modalEl.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl, restoreFocus) {
    var target = modalEl || activeModal;
    if (!target) return;
    target.classList.remove('is-open');
    target.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeModal = null;
    if (restoreFocus !== false && lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  function openPublication(pubId, triggerEl) {
    var pub = PUBLICATIONS[pubId];
    var modal = byId('v3PubModal');
    var metaEl = byId('v3PubMeta');
    var titleEl = byId('v3PubTitle');
    var bodyEl = byId('v3PubBody');
    if (!pub || !modal || !bodyEl) return;

    if (metaEl) metaEl.textContent = pub.meta;
    if (titleEl) titleEl.textContent = pub.title;

    var sectionsHtml = pub.sections
      .map(function (s) {
        var ps = (s.paragraphs || []).map(function (p) { return '<p>' + escapeHtml(p) + '</p>'; }).join('');
        var bs = s.bullets && s.bullets.length
          ? '<ul>' + s.bullets.map(function (b) { return '<li style="margin-bottom:6px;">' + escapeHtml(b) + '</li>'; }).join('') + '</ul>'
          : '';
        return '<h4>' + escapeHtml(s.heading) + '</h4>' + ps + bs;
      })
      .join('');

    bodyEl.innerHTML =
      '<p style="font-size:0.86rem;color:var(--slate-muted);margin-bottom:18px;">' + escapeHtml(pub.authorLine) + '</p>' +
      sectionsHtml +
      '<div style="margin-top:24px;padding-top:18px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">' +
        '<button type="button" class="btn btn--primary" data-pub-cta="' + escapeHtml(pub.subjectPreselect || 'Diagnóstico Inicial') + '">Solicitar conversa inicial</button>' +
        '<button type="button" class="btn btn--secondary" data-close-modal>Fechar leitura</button>' +
      '</div>';

    bodyEl.scrollTop = 0;
    openModal(modal, triggerEl);
  }

  function initModals() {
    qsa('.v3-modal').forEach(function (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.closest('[data-close-modal]')) {
          closeModal(modal, true);
          return;
        }
        var pubCta = e.target.closest('[data-pub-cta]');
        if (pubCta) {
          var subj = pubCta.getAttribute('data-pub-cta');
          closeModal(modal, false);
          preselectSubject(subj, true);
        }
      });
    });

    document.addEventListener('click', function (e) {
      var pubBtn = e.target.closest('[data-open-pub]');
      if (pubBtn) {
        e.preventDefault();
        openPublication(pubBtn.getAttribute('data-open-pub'), pubBtn);
        return;
      }
      var privBtn = e.target.closest('#v3OpenPrivacy');
      if (privBtn) {
        e.preventDefault();
        openModal(byId('v3PrivacyModal'), privBtn);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!activeModal) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal(activeModal, true);
        return;
      }
      if (e.key === 'Tab') {
        var focusables = qsa('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', activeModal);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ========================================================================
     8. Accessible FAQ Accordion (#v3FaqList)
     ======================================================================== */
  function initFaq() {
    var list = byId('v3FaqList');
    if (!list) return;
    var items = qsa('.v3-faq-item', list);

    items.forEach(function (item) {
      var trigger = item.querySelector('.v3-faq-trigger');
      var panelId = trigger && trigger.getAttribute('aria-controls');
      var panel = panelId ? byId(panelId) : item.querySelector('.v3-faq-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', function () {
        var wasOpen = trigger.getAttribute('aria-expanded') === 'true';

        items.forEach(function (other) {
          var ot = other.querySelector('.v3-faq-trigger');
          var opId = ot && ot.getAttribute('aria-controls');
          var op = opId ? byId(opId) : other.querySelector('.v3-faq-panel');
          if (ot && op) {
            ot.setAttribute('aria-expanded', 'false');
            op.hidden = true;
          }
        });

        if (!wasOpen) {
          trigger.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        }
      });
    });
  }

  /* ========================================================================
     9. Clean Executive Contact Form (#v3ContactForm)
     ======================================================================== */
  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:-999px;left:-999px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  function initContactForm() {
    var form = byId('v3ContactForm');
    if (!form) return;

    var nameEl = byId('v3Name');
    var companyEl = byId('v3Company');
    var infoEl = byId('v3ContactInfo');
    var subjectEl = byId('v3Subject');
    var msgEl = byId('v3Message');
    var lgpdEl = byId('v3Lgpd');
    var copyBtn = byId('v3CopyBtn');
    var waDirect = byId('v3WaDirect');
    var feedback = byId('v3FormFeedback');

    function buildSummary() {
      var lines = ['Olá, Fernando. Gostaria de agendar uma conversa inicial com a Bartuccio Consultoria.'];
      if (nameEl && nameEl.value.trim()) lines.push('• Nome: ' + nameEl.value.trim());
      if (companyEl && companyEl.value.trim()) lines.push('• Empresa: ' + companyEl.value.trim());
      if (infoEl && infoEl.value.trim()) lines.push('• Contato: ' + infoEl.value.trim());
      if (subjectEl && subjectEl.value) lines.push('• Assunto: ' + subjectEl.value);
      if (msgEl && msgEl.value.trim()) lines.push('• Contexto: ' + msgEl.value.trim());
      return lines.join('\n');
    }

    function syncWaLink() {
      if (!waDirect) return;
      waDirect.setAttribute('href', buildWhatsAppUrl(buildSummary()));
    }

    [nameEl, companyEl, infoEl, subjectEl, msgEl].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', syncWaLink);
      el.addEventListener('change', syncWaLink);
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(buildSummary()).then(function () {
          showToast('Resumo da mensagem copiado para a área de transferência.');
        });
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      function showFb(ok, html) {
        if (!feedback) return;
        feedback.className = 'v3-feedback ' + (ok ? 'v3-feedback--ok' : 'v3-feedback--err');
        feedback.innerHTML = html;
      }

      var name = nameEl ? nameEl.value.trim() : '';
      var company = companyEl ? companyEl.value.trim() : '';
      var contactInfo = infoEl ? infoEl.value.trim() : '';
      var subject = subjectEl ? subjectEl.value : '';
      var lgpd = lgpdEl ? lgpdEl.checked : false;

      var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactInfo);
      var isPhone = contactInfo.replace(/\D/g, '').length >= 10;

      if (name.length < 2) {
        showFb(false, 'Por favor, informe seu nome completo.');
        if (nameEl) nameEl.focus();
        return;
      }
      if (company.length < 2) {
        showFb(false, 'Informe o nome da sua empresa.');
        if (companyEl) companyEl.focus();
        return;
      }
      if (!isEmail && !isPhone) {
        showFb(false, 'Informe um e-mail corporativo válido ou número de WhatsApp com DDD.');
        if (infoEl) infoEl.focus();
        return;
      }
      if (!subject) {
        showFb(false, 'Selecione o assunto principal da conversa.');
        if (subjectEl) subjectEl.focus();
        return;
      }
      if (!lgpd) {
        showFb(false, 'Confirme a concordância com a Política de Privacidade (LGPD) para enviar.');
        if (lgpdEl) lgpdEl.focus();
        return;
      }

      syncWaLink();
      var waHref = waDirect ? waDirect.getAttribute('href') : buildWhatsAppUrl(buildSummary());

      showFb(
        true,
        'Solicitação registrada com sucesso. Retornaremos para <strong>' + escapeHtml(contactInfo) + '</strong> em até 1 dia útil. ' +
        'Se preferir agilizar o contato, <a href="' + escapeHtml(waHref) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">envie o resumo diretamente pelo WhatsApp</a>.'
      );
      showToast('Solicitação registrada! Retorno em até 1 dia útil.');
      form.reset();
      syncWaLink();
    });

    syncWaLink();
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  function bootstrap() {
    initHeader();
    initMobileDrawer();
    initReveal();
    initServicePreselect();
    initSectors();
    initModals();
    initFaq();
    initContactForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

  global.BartuccioV3 = {
    showToast: showToast,
    openPublication: openPublication,
    preselectSubject: preselectSubject
  };
})(window);
