/**
 * SOLLOS INCORPORAÇÕES & EMPREENDIMENTOS IMOBILIÁRIOS
 * 40 ANOS (1986 - 2026)
 * Main Controller & Services Database
 */

// Banco de Dados Estruturado dos Serviços (com fusões aplicadas)
const SOLLOS_SERVICES = {
  'securitizacao': {
    index: '01',
    id: 'securitizacao',
    title: 'Securitização de Recebíveis Imobiliários',
    shortTitle: 'Securitização (CRI)',
    subtitle: 'Transformando ativos ilíquidos em instrumentos sofisticados do mercado de capitais',
    tag: 'Mercado de Capitais',
    image: './assets/images/securitizacao.jpg',
    lead: 'A securitização é um processo financeiro sofisticado que permite transformar ativos ilíquidos — como financiamentos imobiliários, contratos de locação ou carteiras de compra e venda — em títulos negociáveis no mercado de capitais.',
    description: 'Na Sollos, atuamos na estruturação completa de operações de securitização, com foco especial em Certificados de Recebíveis Imobiliários (CRI). Nossa expertise permite desenhar operações sob medida que antecipam o fluxo de caixa futuro para o empreendedor, proporcionando liquidez imediata para novos investimentos ou reestruturação patrimonial de passivos.',
    benefitsTitle: 'Principais Vantagens Estratégicas',
    benefits: [
      { title: 'Liquidez Imediata', desc: 'Transformação imediata de fluxos e vendas a prazo em recursos líquidos à vista.' },
      { title: 'Isenção Fiscal', desc: 'Benefícios fiscais atrativos para investidores pessoa física (no caso de emissão de CRI).' },
      { title: 'Estrutura Off-Balance', desc: 'Possibilidade contábil de desimobilização do ativo, otimizando os índices de endividamento da empresa.' },
      { title: 'Flexibilidade Operacional', desc: 'Desenho de covenants e prazos customizados conforme a dinâmica de caixa do seu negócio.' }
    ],
    ctaText: 'Estruturar Operação de CRI'
  },
  'build-to-suit': {
    index: '02',
    id: 'build-to-suit',
    title: 'Build to Suit (BTS)',
    shortTitle: 'Build to Suit (BTS)',
    subtitle: 'Construção personalizada sob medida para contratos atípicos de longo prazo',
    tag: 'Desenvolvimento Sob Medida',
    image: './assets/images/bts.jpg',
    lead: 'O modelo Build to Suit (BTS) é a modalidade imobiliária onde a construção ou reforma de um ativo corporativo ou industrial é realizada especificamente para atender às especificações técnicas de um locatário pré-determinado.',
    description: 'Ao invés de imobilizar capital na construção de sedes próprias, fábricas ou centros de distribuição, sua empresa foca integralmente no core business, enquanto a Sollos estrutura e viabiliza investidores para erguer o imóvel exato exigido pela sua operação, firmado através de contratos de locação atípicos e de longo prazo.',
    benefitsTitle: 'Benefícios Estratégicos',
    benefits: [
      { title: 'Customização Total', desc: 'Layout, localização geográfica e especificações de engenharia projetadas exclusivamente para sua operação.' },
      { title: 'Eficiência Financeira', desc: 'Preservação integral do capital de giro para investimentos e crescimento na atividade-fim.' },
      { title: 'Previsibilidade Absoluta', desc: 'Contratos estáveis de longo prazo (10 a 20 anos) garantindo segurança patrimonial e operacional.' },
      { title: 'Padrão Construtivo Superior', desc: 'Empreendimentos modernos com certificações de sustentabilidade e eficiência energética.' }
    ],
    ctaText: 'Iniciar Projeto BTS'
  },
  'fusoes-aquisicoes': {
    index: '03',
    id: 'fusoes-aquisicoes',
    title: 'Fusões e Aquisições (M&A)',
    shortTitle: 'Fusões & Aquisições (M&A)',
    subtitle: 'Expansão estratégica, consolidação de mercado e governança de alta performance',
    tag: 'Assessoria Estratégica',
    image: './assets/images/ma.jpg',
    lead: 'As operações de M&A (Mergers and Acquisitions) são fundamentais para empresas que buscam crescimento inorgânico, diversificação de portfólio imobiliário ou consolidação de liderança de mercado.',
    description: 'A Sollos atua na assessoria completa (buy-side e sell-side), identificando ativos e parceiros estratégicos no setor corporativo. Conduzimos desde o valuation inicial, passando pela modelagem econômico-financeira, estruturação jurídica da transação e negociação de termos contratuais, até o closing definitivo, sempre assegurando sigilo absoluto.',
    benefitsTitle: 'Nossa Atuação',
    benefits: [
      { title: 'Prospecção Qualificada', desc: 'Mapeamento confidencial de targets imobiliários ou investidores potenciais de primeira linha.' },
      { title: 'Modelagem & Valuation', desc: 'Avaliação técnica aprofundada para precificação justa e máxima geração de valor.' },
      { title: 'Negociação & Closing', desc: 'Condução assertiva de minutas, SPAs e governança para fechamento sem fricção jurídica.' },
      { title: 'Sigilo & Confidencialidade', desc: 'Processos com os mais rigorosos protocolos de confidencialidade e governança corporativa.' }
    ],
    ctaText: 'Solicitar Assessoria Sigilosa'
  },
  'due-diligence': {
    index: '04',
    id: 'due-diligence',
    title: 'Due Diligence & Auditoria Imobiliária',
    shortTitle: 'Due Diligence & Auditoria',
    subtitle: 'Segurança jurídica, conformidade regulatória e mitigação profunda de riscos',
    tag: 'Segurança Jurídica',
    image: './assets/images/due-diligence.jpg',
    lead: 'A Due Diligence e Auditoria Imobiliária é o pilar fundamental e inegociável para mitigar riscos patrimoniais em qualquer transação de investimento ou desenvolvimento imobiliário.',
    description: 'A equipe multidisciplinar da Sollos realiza uma investigação profunda e minuciosa sobre os aspectos legais, técnicos, ambientais e contábeis de um ativo ou empresa imobiliária. Nosso processo identifica passivos ocultos, irregularidades documentais ou restrições urbanísticas que possam comprometer a rentabilidade ou a segurança do investimento.',
    benefitsTitle: 'Escopo da Análise Multidisciplinar',
    benefits: [
      { title: 'Jurídico & Dominial', desc: 'Análise minuciosa de toda a cadeia vintenária, certidões negativas, processos judiciais e litígios pendentes.' },
      { title: 'Técnico & Construtivo', desc: 'Conformidade de habite-se, AVCB, regularidade construtiva, zoneamento urbanístico e potencial construtivo.' },
      { title: 'Ambiental & Sanitário', desc: 'Identificação de eventuais passivos de contaminação do solo, licenciamentos e restrições de APPs.' },
      { title: 'Relatório Conclusivo', desc: 'Parecer executivo analítico com matriz de riscos para tomada de decisão fundamentada pela diretoria.' }
    ],
    ctaText: 'Contratar Auditoria / Due Diligence'
  },
  'valuation': {
    index: '05',
    id: 'valuation',
    title: 'Valuation & Avaliação de Ativos',
    shortTitle: 'Valuation & Avaliação',
    subtitle: 'Precisão técnica no valor de mercado alinhada rigorosamente às normas ABNT e IVS',
    tag: 'Engenharia de Avaliações',
    image: './assets/images/valuation.jpg',
    lead: 'O serviço de Valuation e Avaliação Imobiliária da Sollos vai muito além da simples determinação empírica de preços.',
    description: 'Utilizamos metodologias consagradas de engenharia econômica — Fluxo de Caixa Descontado (DCF), Comparativo Direto de Dados de Mercado e Método Involutivo — rigorosamente alinhadas às normas da ABNT (NBR 14.653) e padrões internacionais (IVS). Seja para garantias bancárias, cisões, reavaliação a valor justo (Fair Value) ou transações, nossos laudos oferecem credibilidade irrefutável.',
    benefitsTitle: 'Aplicações dos Laudos Técnicos',
    benefits: [
      { title: 'Garantias Reais', desc: 'Laudos aceitos pelas maiores instituições financeiras do país para estruturação de crédito e debêntures.' },
      { title: 'Decisões de M&A e Desinvestimento', desc: 'Suporte analítico de alta precisão para compradores e vendedores de grandes portfólios.' },
      { title: 'Contábil & IFRS', desc: 'Testes de Impairment, alocação de preço de compra (PPA) e atualização de patrimônio líquido.' },
      { title: 'Rigor Normativo', desc: 'Assinatura por peritos e engenheiros habilitados com ART/RRT e critérios científicos auditáveis.' }
    ],
    ctaText: 'Solicitar Proposta de Valuation'
  },
  'sale-leaseback': {
    index: '06',
    id: 'sale-leaseback',
    title: 'Desmobilização de Ativos (Sale & Leaseback)',
    shortTitle: 'Sale & Leaseback',
    subtitle: 'Liquidez imediata, otimização de balanço e foco estratégico no core business',
    tag: 'Otimização de Capital',
    image: './assets/images/sale-leaseback.jpg',
    lead: 'A operação de Sale & Leaseback (Venda e Locação de Volta) é uma das ferramentas financeiras mais eficazes para empresas que possuem patrimônio imobilizado e demandam capital de giro.',
    description: 'A empresa vende seu imóvel operacional (sede administrativa, indústria ou centro logístico) para um investidor e, simultaneamente, firma um contrato de locação de longo prazo para continuar operando no mesmo local. Com a Sollos, sua empresa transforma "tijolo" em "caixa", mantendo a continuidade operacional e reinvestindo o capital liberado na atividade principal, onde o ROI é substancialmente superior.',
    benefitsTitle: 'Vantagens Financeiras Imediatas',
    benefits: [
      { title: 'Injeção Imediata de Caixa', desc: 'Liberação substancial de liquidez sem contratação de novas dívidas bancárias onerosas.' },
      { title: 'Benefício Fiscal Relevante', desc: 'O valor do aluguel é contabilizado como despesa operacional, dedutível na base do IRPJ e CSLL (Lucro Real).' },
      { title: 'Foco no Core Business', desc: 'Deixe a gestão de ativos imobiliários pesados e canalize recursos na expansão do seu negócio.' },
      { title: 'Segurança Operacional', desc: 'Contratos de longo prazo que garantem estabilidade de ocupação e preservam investimentos em benfeitorias.' }
    ],
    ctaText: 'Simular Operação Sale & Leaseback'
  },
  'desenvolvimento-varejo': {
    index: '07',
    id: 'desenvolvimento-varejo',
    title: 'Desenvolvimento de Varejo (Power Centers)',
    shortTitle: 'Power Centers & Varejo',
    subtitle: 'Complexos comerciais de conveniência, grandes âncoras e alta densidade de consumo',
    tag: 'Varejo Comercial',
    image: './assets/images/varejo.jpg',
    lead: 'Os Power Centers e Strip Malls representam a vanguarda e a evolução do varejo físico: complexos a céu aberto ancorados por marcas líderes de mercado.',
    description: 'Ancorados por grandes marcas (Big Box), redes supermercadistas ou home centers, com foco total na conveniência, facilidade de acesso viário, estacionamento amplo e baixo custo condominial. A Sollos atua desde a identificação do terreno (Land Banking) até a modelagem do tenant mix e comercialização de contratos atípicos.',
    benefitsTitle: 'Características do Modelo de Sucesso',
    benefits: [
      { title: 'Lojas Âncoras Estratégicas', desc: 'Grandes redes do varejo nacional que asseguram fluxo constante e previsibilidade de público.' },
      { title: 'Baixo Custo Operacional', desc: 'Operação simplificada a céu aberto com condomínio significativamente menor que shoppings tradicionais.' },
      { title: 'Acessibilidade & Visibilidade', desc: 'Posicionamento em rodovias, anéis viários ou avenidas com grande fluxo diário de veículos.' },
      { title: 'Alta Rentabilidade', desc: 'Retorno sobre o capital investido superior para desenvolvedores, fundos e investidores imobiliários.' }
    ],
    ctaText: 'Desenvolver Complexo de Varejo'
  }
};

/* ==========================================================================
   APP CONTROLLER
   ========================================================================== */
class SollosApp {
  constructor() {
    this.services = SOLLOS_SERVICES;
    this.activeServiceKey = null;
    this.currentTrackFilter = 'all';
    this.init();
  }

  init() {
    if (window.sollosI18n) {
      window.sollosI18n.init();
    }
    this.initThemeToggle();
    this.initPreloader();
    this.initHeaderScroll();
    this.initMobileNav();
    this.initServiceModal();
    this.initTrackRecordPortfolio();
    this.initPartnerLogosMarquee();
    this.initSegmentTabs();
    this.initContactForm();
    this.initSmoothNavScroll();
    this.checkInitialHash();
    this.initHeroVideoAutoplay();
  }

  /* -------------------------------------------------------------
     THEME TOGGLE ENGINE (DEFAULT LIGHT & DUAL THEME)
  ------------------------------------------------------------- */
  initThemeToggle() {
    // Inicia por padrão no tema claro (light) ou recupera do localStorage
    const savedTheme = localStorage.getItem('sollos-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('sollos-theme', newTheme);
      });
    });
  }


  /* -------------------------------------------------------------
     PRELOADER COM CONTAGEM 1986 -> 2026
  ------------------------------------------------------------- */
  initPreloader() {
    const preloader = document.getElementById('sitePreloader');
    if (!preloader) return;

    const counterEl = document.getElementById('preloaderYear');
    const barEl = document.getElementById('preloaderBar');

    let startYear = 1986;
    const targetYear = 2026;
    const duration = 1600; // ms
    const startTime = performance.now();

    const updatePreloader = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const currentYear = Math.floor(startYear + (targetYear - startYear) * progress);
      if (counterEl) counterEl.textContent = currentYear;
      if (barEl) barEl.style.width = `${progress * 100}%`;

      if (progress < 1) {
        requestAnimationFrame(updatePreloader);
      } else {
        if (counterEl) counterEl.textContent = targetYear;
        setTimeout(() => {
          preloader.classList.add('loaded');
          // Dispara animações no hero
          document.body.classList.add('app-ready');
          this.triggerHeroAnimations();
        }, 300);
      }
    };

    requestAnimationFrame(updatePreloader);
  }

  triggerHeroAnimations() {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      heroContent.querySelectorAll('.text-reveal-line').forEach((line, i) => {
        setTimeout(() => {
          line.classList.add('revealed');
        }, i * 180);
      });
    }
  }

  /* -------------------------------------------------------------
     HEADER SCROLL EFFECT
  ------------------------------------------------------------- */
  initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const onScroll = () => {
      if (window.pageYOffset > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* -------------------------------------------------------------
     MOBILE NAVIGATION
  ------------------------------------------------------------- */
  initMobileNav() {
    const toggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav-menu');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      nav.classList.toggle('open');
      document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    // Fecha ao clicar em um link
    nav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        nav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* -------------------------------------------------------------
     SERVICE MODAL ENGINE (GAVETA DE DETALHES DE ALTA DEFINIÇÃO)
  ------------------------------------------------------------- */
  initServiceModal() {
    const modal = document.getElementById('serviceModal');
    if (!modal) return;

    const closeBtn = modal.querySelector('.service-modal-close');
    const dialog = modal.querySelector('.service-modal-dialog');

    // Fechar Modal
    const closeModal = () => {
      this.activeServiceKey = null;
    this.currentTrackFilter = 'all';
      modal.classList.remove('active');
      document.body.style.overflow = '';
      if (window.location.hash.startsWith('#servico-')) {
        history.replaceState(null, null, ' ');
      }
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });

    // Abrir Modal ao Clicar em Cards
    document.querySelectorAll('[data-service-trigger]').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const serviceKey = trigger.dataset.serviceTrigger;
        this.openServiceModal(serviceKey);
      });
    });
  }

  refreshActiveModal() {
    if (this.activeServiceKey) {
      const modal = document.getElementById('serviceModal');
      if (modal && modal.classList.contains('active')) {
        this.openServiceModal(this.activeServiceKey, false);
      }
    }
  }

  openServiceModal(serviceKey, updateHistory = true) {
    this.activeServiceKey = serviceKey;
    const data = (window.sollosI18n && typeof window.sollosI18n.getServiceData === 'function')
      ? window.sollosI18n.getServiceData(serviceKey)
      : this.services[serviceKey];

    if (!data) return;

    const modal = document.getElementById('serviceModal');
    if (!modal) return;

    // Popula dados dinâmicos
    const modalEyebrow = modal.querySelector('.service-modal-eyebrow');
    const modalTitle = modal.querySelector('.service-modal-title');
    const modalSubtitle = modal.querySelector('.service-modal-subtitle');
    const modalImg = modal.querySelector('.service-modal-img');
    const modalText = modal.querySelector('.service-modal-text');
    const modalBenefitsTitle = modal.querySelector('.service-modal-benefits-title');
    const modalBenefitsList = modal.querySelector('.service-modal-benefits-list');
    const modalCtaBtn = modal.querySelector('.service-modal-cta-btn');

    if (modalEyebrow) modalEyebrow.textContent = `${data.index} · ${data.tag}`;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalSubtitle) modalSubtitle.textContent = data.subtitle;
    if (modalImg) {
      modalImg.src = data.image;
      modalImg.alt = data.title;
    }
    if (modalText) {
      modalText.innerHTML = `
        <p style="margin-bottom: 1.2rem; font-weight: 500; color: var(--text-primary); font-size: 1.15rem; line-height: 1.6;">${data.lead}</p>
        <p>${data.description}</p>
      `;
    }
    if (modalBenefitsTitle) modalBenefitsTitle.textContent = data.benefitsTitle;
    
    if (modalBenefitsList) {
      modalBenefitsList.innerHTML = data.benefits.map(b => `
        <li class="service-modal-benefit-item">
          <span class="service-benefit-bullet">✦</span>
          <div>
            <strong style="color: var(--text-primary); font-weight: 600;">${b.title}:</strong>
            <span>${b.desc}</span>
          </div>
        </li>
      `).join('');
    }


    if (modalCtaBtn) {
      modalCtaBtn.textContent = data.ctaText;
      modalCtaBtn.onclick = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        const contactSection = document.getElementById('contato');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
          const select = document.getElementById('formService');
          if (select) {
            select.value = serviceKey;
            select.focus();
          }
        }
      };
    }

    // Abre
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (updateHistory) history.replaceState(null, null, `#servico-${serviceKey}`);
  }

  checkInitialHash() {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#servico-')) {
      const key = hash.replace('#servico-', '');
      if (this.services[key]) {
        setTimeout(() => this.openServiceModal(key), 600);
      }
    }
  }

  /* -------------------------------------------------------------
     FORMULÁRIO DE CONTATO COM MICROINTERAÇÕES
  ------------------------------------------------------------- */
  initContactForm() {
    const form = document.getElementById('sollosContactForm');
    if (!form) return;

    const feedback = form.querySelector('.form-feedback');
    const submitBtn = form.querySelector('button[type="submit"]');

    // Floating label states
    form.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
      input.addEventListener('focus', () => {
        input.closest('.form-group')?.classList.add('focused');
      });
      input.addEventListener('blur', () => {
        if (!input.value) {
          input.closest('.form-group')?.classList.remove('focused');
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <span style="display: inline-flex; align-items: center; gap: 0.5rem;">
          <svg style="animation: spin 1s linear infinite; width: 16px; height: 16px;" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10" stroke-width="3" stroke-dasharray="32" stroke-linecap="round"></circle></svg>
          Enviando...
        </span>
      `;
      submitBtn.disabled = true;

      // Simulação elegante de envio seguro
      setTimeout(() => {
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
        
        if (feedback) {
          feedback.className = 'form-feedback success';
          const curLang = window.sollosI18n ? window.sollosI18n.currentLang : 'pt';
          feedback.innerHTML = (window.sollosI18n && window.sollosI18n.data[curLang]) ? window.sollosI18n.data[curLang].form_success_msg : '<strong>Mensagem enviada com sucesso!</strong>'; /*
            <strong>Mensagem enviada com sucesso!</strong><br>
            A equipe sênior da Sollos entrará em contato em breve para discutir as necessidades do seu projeto.
          */
          feedback.style.display = 'block';
        }

        form.reset();
        setTimeout(() => {
          if (feedback) feedback.style.display = 'none';
        }, 8000);
      }, 1200);
    });
  }

  /* -------------------------------------------------------------
     SMOOTH NAVIGATION SCROLL
  ------------------------------------------------------------- */
  initSmoothNavScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#' || targetId.startsWith('#servico-')) return;
        
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* -------------------------------------------------------------
     SAFE VIDEO AUTOPLAY ENGINE (HERO & SHOWCASE VÍDEOS)
  ------------------------------------------------------------- */
  /* -------------------------------------------------------------
     PORTFÓLIO COMPLETO TRACK RECORD (37 OPERAÇÕES)
  ------------------------------------------------------------- */
  initTrackRecordPortfolio() {
    const pills = document.querySelectorAll('.track-filter-pill');
    pills.forEach(btn => {
      btn.addEventListener('click', () => {
        pills.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentTrackFilter = btn.dataset.trackFilter || 'all';
        this.renderTrackPortfolio();
      });
    });

    this.renderTrackPortfolio();
  }

  renderTrackPortfolio() {
    const grid = document.getElementById('trackPortfolioGrid');
    if (!grid) return;

    const lang = window.sollosI18n ? window.sollosI18n.currentLang : 'pt';
    const items = this.currentTrackFilter === 'all'
      ? SOLLOS_TRACK_RECORD_PORTFOLIO
      : SOLLOS_TRACK_RECORD_PORTFOLIO.filter(i => i.cat === this.currentTrackFilter);

    grid.innerHTML = '';
    items.forEach(item => {
      const title = lang === 'en' ? item.titleEn : lang === 'zh' ? item.titleEn : item.titlePt;
      const cat = lang === 'en' ? item.catEn : lang === 'zh' ? item.catEn : item.catPt;
      const ctaText = lang === 'en' ? 'Details ➔' : lang === 'zh' ? '详情 ➔' : 'Detalhes ➔';

      const imgStyle = item.imgPos ? ` style="object-position: ${item.imgPos};"` : '';

      const card = document.createElement('article');
      card.className = 'track-mini-card';
      card.innerHTML = `
        <div class="track-mini-img">
          <img src="${item.img}" alt="${title} - ${item.loc}" loading="lazy"${imgStyle}>
          <span class="track-mini-year">${item.year}</span>
          <span class="track-mini-cat">${cat}</span>
        </div>
        <div class="track-mini-body">
          <h4 class="track-mini-title">${title}</h4>
          <div class="track-mini-loc">${item.loc}</div>
          <div class="track-mini-area">${item.area}</div>
          <div class="track-mini-footer">
            <span class="track-mini-partners">${item.partners}</span>
            <a href="#contato" class="track-mini-link">${ctaText}</a>
          </div>
        </div>
      `;

      const link = card.querySelector('.track-mini-link');
      if (link) {
        link.addEventListener('click', (e) => {
          const contactSection = document.getElementById('contato');
          if (contactSection) {
            e.preventDefault();
            contactSection.scrollIntoView({ behavior: 'smooth' });
            const msgField = document.getElementById('formMessage');
            if (msgField && !msgField.value.trim()) {
              msgField.value = lang === 'en'
                ? `I would like more information about the operation: ${title} (${item.loc} - ${item.year}).`
                : `Gostaria de mais informações sobre a operação: ${title} (${item.loc} - ${item.year}).`;
            }
          }
        });
      }

      grid.appendChild(card);
    });
  }

  /* -------------------------------------------------------------
     TARJA HORIZONTAL SEQUENCIAL DE LOGOTIPOS (142 PARCEIROS)
  ------------------------------------------------------------- */
  initPartnerLogosMarquee() {
    const partnerLogosTrack = document.getElementById('partnerLogosTrack');
    if (!partnerLogosTrack) return;

    const totalLogos = 148;
    const excludedLogos = new Set([24, 46, 56, 58, 64, 104]);
    const fragment = document.createDocumentFragment();
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 1; i <= totalLogos; i++) {
        if (excludedLogos.has(i)) continue;
        const num = String(i).padStart(3, '0');
        const card = document.createElement('div');
        card.className = 'partner-logo-card';
        if (pass === 1) card.setAttribute('aria-hidden', 'true');
        card.innerHTML = `<img src="./assets/images/partners/logo_${num}.png?v=20261222-3" alt="Empresa Parceira ${i}" loading="lazy">`;
        fragment.appendChild(card);
      }
    }
    partnerLogosTrack.appendChild(fragment);
  }

  /* -------------------------------------------------------------
     SELETOR DE SEGMENTOS DE ATIVOS (50 CATEGORIAS)
  ------------------------------------------------------------- */
  initSegmentTabs() {
    const segmentBtns = document.querySelectorAll('.segment-tab-btn');
    if (!segmentBtns.length) return;

    segmentBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        segmentBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
      });
    });
  }

  initHeroVideoAutoplay() {
    const videos = document.querySelectorAll('video[muted]');
    videos.forEach(video => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          const playOnInteraction = () => {
            video.play();
            window.removeEventListener('click', playOnInteraction);
            window.removeEventListener('touchstart', playOnInteraction);
          };
          window.addEventListener('click', playOnInteraction, { once: true });
          window.addEventListener('touchstart', playOnInteraction, { once: true });
        });
      }
    });
  }
}

// ==========================================================================
// PORTFÓLIO COMPLETO TRACK RECORD (37 OPERAÇÕES OFICIAIS 1995 - 2027)
// ==========================================================================
const SOLLOS_TRACK_RECORD_PORTFOLIO = [
  { year: "1995", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Atacadão", titleEn: "Big Box Store – Atacadão", loc: "Vila Maria (Marginal Tietê) / SP", area: "Área Construída: 15.000 m²", partners: "Sollos • Atacadão", img: "./assets/images/track_record/p02.jpg" },
  { year: "1995", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – Atacadão", titleEn: "Distribution Center – Atacadão", loc: "Vila Maria (Marginal Tietê) / SP", area: "Área de Terreno: 95.000 m²", partners: "Sollos • Atacadão", img: "./assets/images/track_record/p03.jpg" },
  { year: "1997", cat: "terreno", catPt: "Terreno & Incorporação", catEn: "Land & Development", titlePt: "Terreno – Plano 100 / Rossi Residencial (Vida Nova)", titleEn: "Land – Plano 100 / Rossi Residencial (Vida Nova)", loc: "Parque Savoy City / SP", area: "Incorporação Residencial", partners: "Rossi • Sollos • Savoy", img: "./assets/images/track_record/p04.jpg" },
  { year: "2006", cat: "terreno", catPt: "Incorporação Alto Padrão", catEn: "Luxury Residential Land", titlePt: "Terreno p/ Incorporação Residencial – Condomínio Villa Natura", titleEn: "High-End Residential Land – Villa Natura Condominium", loc: "Av. Washington Luís, 1.277 – Alto da Boa Vista / SP", area: "Incorporação Residencial de Alto Padrão", partners: "America Properties • Sollos", img: "./assets/images/track_record/p05.jpg" },
  { year: "2008", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – Dia% / FedEx / Patrus", titleEn: "Distribution Center – Dia% / FedEx / Patrus", loc: "Guarulhos / SP", area: "Terreno: 123.705 m² • Construída: 46.947 m²", partners: "FedEx • Patrus • Dia% • Rapidão Cometa • Savoy", img: "./assets/images/track_record/p06.jpg" },
  { year: "2009", cat: "shopping", catPt: "Shopping Center", catEn: "Shopping Center", titlePt: "Shopping Center União", titleEn: "Shopping Center União", loc: "Osasco / SP", area: "Terreno: 204.000 m² • Construída: 98.000 m²", partners: "Sollos • ABB • Savoy", img: "./assets/images/track_record/p07.jpg" },
  { year: "2009", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – Carrefour", titleEn: "Distribution Center – Carrefour", loc: "Itapevi - SP", area: "Plataforma Logística", partners: "Diase • Sollos • Carrefour", img: "./assets/images/track_record/p08.jpg" },
  { year: "2012", cat: "bigbox", catPt: "Loja Big Box", catEn: "Big Box Store", titlePt: "Loja Big Box – Cobasi", titleEn: "Big Box Store – Cobasi", loc: "Central Interlagos - SP", area: "Varejo Especializado Pet", partners: "Sollos • Cobasi", img: "./assets/images/track_record/p09.jpg" },
  { year: "2014", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Atacadão", titleEn: "Big Box Store – Atacadão", loc: "Alagoinhas - BA", area: "Varejo Atacarejo", partners: "Sollos • Atacadão", img: "./assets/images/track_record/p10.jpg" },
  { year: "2014", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Paulista - PE", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p11.jpg" },
  { year: "2014", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – Assaí Atacadista", titleEn: "Distribution Center – Assaí Atacadista", loc: "Paulista - PE", area: "Operação Logística Regional", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p12.jpg" },
  { year: "2015", cat: "shopping", catPt: "Loja Big Box / Shopping", catEn: "Big Box / Shopping Mall", titlePt: "Loja Big Box – C&C Casa e Construção", titleEn: "Big Box Store – C&C Casa e Construção", loc: "Central Plaza Shopping - SP", area: "Varejo Material de Construção", partners: "Sollos • C&C", img: "./assets/images/track_record/p13.jpg" },
  { year: "2016", cat: "cd", catPt: "Centro de Distribuição", catEn: "Distribution Center", titlePt: "Centro de Distribuição – CONE / GPA", titleEn: "Distribution Center – CONE / GPA", loc: "Cabo de Santo Agostinho - PE", area: "Terreno: 303.000 m² • Construída: 109.359 m²", partners: "CONE • Sollos • GPA", img: "./assets/images/track_record/p14.jpg", imgPos: "center 8%" },
  { year: "2016", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Lauro de Freitas - BA", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p15.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Camaçari - BA", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p16.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Golf Club Salvador - BA", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p17.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Jaraguá / Parada de Taipas - SP", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p18.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Benfica / Sabão Rio - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p19.jpg" },
  { year: "2018", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Balas Juquinha / Santo André - SP", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p20.jpg" },
  { year: "2019", cat: "shopping", catPt: "Power Center", catEn: "Power Center", titlePt: "Power Center – Assaí + Obramax", titleEn: "Power Center – Assaí + Obramax", loc: "Praia Grande / SP", area: "Complexo Varejo & Atacado", partners: "Sollos • Obramax • Assaí", img: "./assets/images/track_record/p21.jpg" },
  { year: "2019", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Mesquita (Rio Dutra) - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p22.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Recife (Imbiribeira) - PE", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p23.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Nova Iguaçu – Via Light - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p24.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "São Gonçalo (Porto Velho) - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p25.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box Construção", catEn: "Big Box Construction", titlePt: "Loja Big Box – Obramax", titleEn: "Big Box Store – Obramax", loc: "Mesquita - RJ", area: "Atacado de Construção", partners: "Sollos • Obramax", img: "./assets/images/track_record/p26.jpg" },
  { year: "2021", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Dom Atacadista", titleEn: "Big Box Store – Dom Atacadista", loc: "Inhaúma - RJ", area: "Varejo Atacarejo", partners: "Sollos • Dom Atacadista", img: "./assets/images/track_record/p27.jpg" },
  { year: "2021", cat: "terreno", catPt: "Terreno Expansão", catEn: "Expansion Land", titlePt: "Terreno Vizinho SH Central Plaza (Expansão)", titleEn: "Adjacent Land to Central Plaza Mall (Expansion)", loc: "Ipiranga – SP", area: "Área de Terreno: 56.370 m²", partners: "ACIL • Sollos • Savoy", img: "./assets/images/track_record/p28.jpg" },
  { year: "Marco", cat: "terreno", catPt: "Terrenos & Incorporação", catEn: "Land & Development", titlePt: "Venda de Terreno Colgate-Palmolive (Living Magic Osasco)", titleEn: "Colgate-Palmolive Land Sale (Living Magic Osasco)", loc: "Osasco / SP", area: "Incorporação Residencial • Terrenos Estruturados", partners: "Colgate-Palmolive • Living", img: "./assets/images/track_record_colgate_living_magic.jpg" },
  { year: "2022", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Araruama - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p29.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Macaé - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p30.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Bangu - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p31.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Duque de Caxias - RJ", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p32.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Olinda - PE", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p33.jpg" },
  { year: "2023", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Dom Atacadista", titleEn: "Big Box Store – Dom Atacadista", loc: "Duque de Caxias - RJ", area: "Varejo Atacarejo", partners: "Sollos • Dom Atacadista", img: "./assets/images/track_record/p34.jpg" },
  { year: "2024", cat: "bigbox", catPt: "Big Box & Atacarejo", catEn: "Big Box Retail", titlePt: "Loja Big Box – Assaí Atacadista", titleEn: "Big Box Store – Assaí Atacadista", loc: "Guarujá - SP", area: "Varejo Atacarejo", partners: "Sollos • Assaí Atacadista", img: "./assets/images/track_record/p35.jpg" },
  { year: "2025", cat: "bigbox", catPt: "Big Box Construção", catEn: "Big Box Construction", titlePt: "Loja Big Box – Obramax", titleEn: "Big Box Store – Obramax", loc: "São Gonçalo - RJ", area: "Atacado de Construção", partners: "Sollos • Obramax", img: "./assets/images/track_record/p36.jpg" },
  { year: "2027", cat: "bigbox", catPt: "Big Box Construção", catEn: "Big Box Construction", titlePt: "Loja Big Box – Obramax", titleEn: "Big Box Store – Obramax", loc: "Rodoanel / Carapicuíba - SP", area: "Atacado de Construção", partners: "Sollos • Obramax", img: "./assets/images/track_record/p37.jpg" }
];

// Inicializa a aplicação
document.addEventListener('DOMContentLoaded', () => {
  window.sollosApp = new SollosApp();
});
