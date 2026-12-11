/**
 * GRH INDIA — NEXT-GENERATION ENTERPRISE JAVASCRIPT ENGINE
 * Handles: Scroll animations, Dynamic Counters, Clinical Matcher Engine,
 * Radar Hub Telemetry, Filterable Portfolio, Spec Modals & Requisition.
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. NAVBAR SCROLL STATE & BACK TO TOP BUTTON
  // =========================================================================
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active navigation link tracking via IntersectionObserver
  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        if (id) {
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(sec => navObserver.observe(sec));


  // =========================================================================
  // 2. MOBILE NAVIGATION DRAWER
  // =========================================================================
  const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileCloseBtn = document.getElementById('mobile-close-btn');
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
  const mobileDrawerCta = document.getElementById('mobile-drawer-cta');

  if (mobileToggleBtn && mobileDrawer) {
    mobileToggleBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    const closeDrawer = () => {
      mobileDrawer.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeDrawer);

    mobileNavItems.forEach(item => {
      item.addEventListener('click', closeDrawer);
    });

    if (mobileDrawerCta) {
      mobileDrawerCta.addEventListener('click', () => {
        closeDrawer();
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }


  // =========================================================================
  // 3. STAT COUNTERS ANIMATION
  // =========================================================================
  const counterElements = document.querySelectorAll('.counter-number');
  let hasCounted = false;

  const countUp = (el, target, duration = 1800) => {
    const startTime = performance.now();
    const startValue = 0;

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(startValue + (target - startValue) * easeOut);
      el.textContent = currentValue;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        el.textContent = target;
      }
    };

    requestAnimationFrame(animate);
  };

  const statsSection = document.querySelector('.stats-ribbon');
  if (statsSection) {
    const triggerCounters = () => {
      if (hasCounted) return;
      hasCounted = true;
      counterElements.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        if (!isNaN(target)) {
          countUp(counter, target);
        }
      });
    };

    // Immediate check if already visible in viewport
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
      triggerCounters();
    } else {
      const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            triggerCounters();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      statsObserver.observe(statsSection);
    }
  }


  // =========================================================================
  // 4. INTERACTIVE CLINICAL WOUND CARE MATCHER (TRIAGE ENGINE)
  // =========================================================================
  const indicationButtons = document.querySelectorAll('.indication-btn');
  const thicknessButtons = document.querySelectorAll('.thickness-btn');
  const matcherTitle = document.getElementById('matcher-product-title');
  const matcherSub = document.getElementById('matcher-product-sub');
  const matcherSpecsList = document.getElementById('matcher-specs-list');
  const matcherTipText = document.getElementById('matcher-tip-text');

  let currentIndication = 'burns';
  let currentThickness = '1mm';

  const clinicalDatabase = {
    'burns_1mm': {
      title: 'MatriDerm® 1mm Dermal Matrix',
      sub: 'Single-Stage Simultaneous Skin Grafting Protocol (STSG)',
      tip: 'For full-thickness burn excision, 1mm MatriDerm combined simultaneously with STSG offers rapid neovascularization with up to 95% graft take rate.',
      specs: [
        'Allows simultaneous STSG graft application in a single surgical session.',
        'Porous 3D cross-linked collagen-elastin structure promotes rapid cellular migration.',
        'Significantly minimizes secondary joint contractures and hypertrophic scarring.',
        'Reduces hospital length of stay and repeat surgical revisions.'
      ]
    },
    'burns_2mm': {
      title: 'MatriDerm® 2mm Scaffold Matrix',
      sub: 'Two-Stage Deep Contour & High Mechanical Load Protocol',
      tip: 'Indicated for extensive full-thickness burns requiring greater neodermis thickness, load-bearing anatomical sites, or delayed secondary autografting.',
      specs: [
        'Provides enhanced neodermis volume in deep third-degree thermal injuries.',
        'Engineered for maximum tensile strength on joint surfaces, hands, and neck.',
        'Integrates with Negative Pressure Wound Therapy (NPWT) for superior bed prep.',
        'Biocompatible native bovine collagen with hydrolysed alpha-elastin.'
      ]
    },
    'burns_fenestrated': {
      title: 'MatriDerm® Fenestrated / Flex Matrix',
      sub: 'High Exudate Drainage & Dynamic Contour Bed Protocol',
      tip: 'Precision micro-fenestrations facilitate effortless wound drainage, avoiding seroma formation beneath the dermal scaffold.',
      specs: [
        'Pre-fenestrated design facilitates seamless fluid and hematoma egress.',
        'Conforms smoothly across irregular body contours, flexing without tearing.',
        'Optimal for extensive body surface area (TBSA) thermal reconstructive procedures.',
        'Sterile single-use packaging with ready-to-hydrate ease in saline.'
      ]
    },
    'dfu_1mm': {
      title: 'MatriDerm® 1mm Diabetic Foot Ulcer Protocol',
      sub: 'Dermal Matrix Bed Regeneration & Soft-Tissue Closure Protocol',
      tip: 'Ensure thorough debridement and off-loading before applying matrix. Promotes granulation over exposed tendon and periosteum.',
      specs: [
        'Stimulates capillary budding and activates native fibroblast deposition.',
        'Protects exposed tendons and prevents deep osteomyelitis progression.',
        'Acellular dermal scaffold creates a stable vascularized neodermis bed.',
        'Substantially shortens chronic closure time and mitigates limb amputation risk.'
      ]
    },
    'dfu_2mm': {
      title: 'MatriDerm® 2mm Deep Cavity Protocol',
      sub: 'Deep Plantar Ulceration & Tissue Defect Reconstruction',
      tip: 'Ideal for deep plantar defects where substantial tissue loss requires structural cushion.',
      specs: [
        'Provides robust subcutaneous structural padding beneath weight-bearing soles.',
        'Facilitates robust tissue bridge across non-vascular bone margins.',
        'Compatible with biological offloading boots and advanced NPWT dressings.',
        'High clinical success across chronic refractory diabetic wound centers.'
      ]
    },
    'dfu_fenestrated': {
      title: 'MatriDerm® Fenestrated Exudative Bed Protocol',
      sub: 'High Exudate Diabetic Ulcer Drainage & Granulation Protocol',
      tip: 'Recommended when moderate-to-heavy wound drainage is present in complex neuropathic or post-debridement wounds.',
      specs: [
        'Precision micro-fenestrations facilitate rapid drainage of wound exudate.',
        'Prevents maceration of fragile periwound skin edges.',
        'Promotes active cell migration and neovascularization across the ulcer bed.',
        'Accelerates epithelial advancement from the wound borders.'
      ]
    },
    'natrox_ctot_1mm': {
      title: 'NATROX® O₂ Continuous Topical Oxygen Therapy (cTOT)',
      sub: 'Active Humidified O₂ Delivery (13 ml/hr) for Stalled Chronic Ulcers',
      tip: 'Place the sterile Oxygen Delivery System (ODS) directly over the debrided wound bed beneath standard dressing. 24/7 continuous oxygen delivery stimulates angiogenesis and overcomes chronic tissue hypoxia.',
      specs: [
        'Delivers continuous 98% pure humidified oxygen (13 ml/hr) directly to wound tissue 24/7.',
        'Achieved 71% healing rate in multi-center RCT trials for refractory diabetic foot ulcers.',
        'Portable, lightweight (140g) wearable device operates completely silently.',
        'UK NICE Medtech Innovation Briefing (MIB208) clinically validated technology.'
      ]
    },
    'natrox_ctot_2mm': {
      title: 'NATROX® O₂ Deep Tissue & Cavity Ulcer Protocol',
      sub: 'Severe Hypoxic Plantar & Cavity Defect Oxygenation',
      tip: 'For deep ulcers, use NATROX® O₂ in combination with moist wound padding or MatriDerm to accelerate granulation in low-perfusion wound beds.',
      specs: [
        'Overcomes deep tissue microvascular hypoxia in ischemic and neuropathic ulcers.',
        'Accelerates collagen synthesis, fibroblast proliferation, and native bacterial defense.',
        'Dual rechargeable smart batteries swapped seamlessly once every 24 hours.',
        'Significant reduction in chronic wound pain reported across clinical cohorts.'
      ]
    },
    'natrox_ctot_fenestrated': {
      title: 'NATROX® O₂ Continuous cTOT with Exudate Management',
      sub: 'Exudative Ulcers, Venous Stasis & Dehiscent Wounds',
      tip: 'The flexible ODS ring allows exudate to pass freely into secondary absorbent foam or dressing while oxygen diffuses uniformly into the wound base.',
      specs: [
        'Non-adherent silicone ODS allows fluid to pass into secondary dressing without disturbing therapy.',
        'Fully compatible with standard compression therapy for venous leg ulcers (VLUs).',
        'Significantly reduces biofilm burden and promotes edge advancement.',
        'Distributed and clinically supported nationwide by GR Healthaids Pvt. Ltd.'
      ]
    },
    'reconstruction_1mm': {
      title: 'MatriDerm® 1mm Aesthetic Reconstruction Matrix',
      sub: 'Burn Scar Contracture Release & Oncologic Defect Reconstruction',
      tip: 'After surgical release of neck, axilla, or flexion creases, 1mm MatriDerm restores skin suppleness and full range of motion.',
      specs: [
        'Restores natural skin elasticity and pliability in functional flexion zones.',
        'Demonstrates superior histological skin quality matching native dermal architecture.',
        'Minimizes donor site harvesting morbidity with thinner split-thickness grafts.',
        'Gold standard choice for pediatric and adult plastic reconstructive surgery.'
      ]
    },
    'reconstruction_2mm': {
      title: 'MatriDerm® 2mm Reconstructive Template',
      sub: 'Complex Contour Restoration & Post-Tumor Resection',
      tip: 'Restores soft-tissue volume following sarcoma or basal cell carcinoma excision where flap surgery is contraindicated.',
      specs: [
        'Replaces substantial dermal thickness without demanding complex microvascular free flaps.',
        'Excellent cosmetic contouring in facial, scalp, and torso reconstructions.',
        'Provides protective barrier over exposed calvarium and cartilage.',
        'High take rates even in elderly or comorbid oncologic patients.'
      ]
    },
    'reconstruction_fenestrated': {
      title: 'MatriDermflex Reconstructive Mesh',
      sub: 'Dynamic Articular Reconstruction & Curved Defect Protocol',
      tip: 'Engineered with bi-directional stretch capability for joints, elbows, and rounded surfaces.',
      specs: [
        'Conforms precisely over complex 3D convex and concave anatomical curvatures.',
        'Eliminates tenting and dead space under the autograft.',
        'Enhances surgical ease in tight aesthetic and reconstructive planes.',
        'Over 15 years of surgical validation across top European and Indian centers.'
      ]
    },
    'trauma_1mm': {
      title: 'MatriDerm® 1mm Acute Trauma Matrix',
      sub: 'High-Energy Degloving & Traumatic Soft Tissue Loss',
      tip: 'Apply in emergency theater within 24-48 hours after clear surgical margin debridement.',
      specs: [
        'Converts complex open musculoskeletal wounds into single-stage graftable beds.',
        'Covers exposed paratenon and periosteum with rapid capillary growth.',
        'Reduces donor site harvesting requirements by up to 50%.',
        'Proven in road traffic accidents, industrial crush injuries, and defense trauma.'
      ]
    },
    'trauma_2mm': {
      title: 'MatriDerm® 2mm Heavy Trauma Scaffold',
      sub: 'Extensive Musculoskeletal Defect & Blast Injury Management',
      tip: 'Designed for high-impact limb salvage cases where significant subcutaneous layer is destroyed.',
      specs: [
        'Provides heavy-duty biological scaffold resisting sheer forces.',
        'Prevents graft adherence to underlying sliding structures.',
        'Supports stable, durable long-term skin envelope able to withstand friction.',
        'Extensively used across military hospitals and apex trauma institutions.'
      ]
    },
    'trauma_fenestrated': {
      title: 'MatriDerm® Fenestrated Trauma Solution',
      sub: 'Traumatic Wound Drainage & High Output Management',
      tip: 'Allows continuous vacuum aspiration under NPWT without clogging or fluid pooling.',
      specs: [
        'Compatible with negative pressure wound therapy up to -125 mmHg.',
        'Avoids hematoma accumulation under high-risk traumatic grafts.',
        'Accelerates stable wound closure in contaminated trauma environments.',
        'Supplied sterile in moisture-barrier blister packs.'
      ]
    }
  };

  const updateMatcherDisplay = () => {
    const key = `${currentIndication}_${currentThickness}`;
    const data = clinicalDatabase[key] || clinicalDatabase['burns_1mm'];

    if (matcherTitle) matcherTitle.textContent = data.title;
    if (matcherSub) matcherSub.textContent = data.sub;
    if (matcherTipText) matcherTipText.textContent = data.tip;

    if (matcherSpecsList) {
      matcherSpecsList.innerHTML = data.specs
        .map(spec => `
          <li class="result-detail-item">
            <i class="fas fa-check"></i>
            <span>${spec}</span>
          </li>
        `).join('');
    }
  };

  indicationButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      indicationButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentIndication = btn.getAttribute('data-indication');
      updateMatcherDisplay();
    });
  });

  thicknessButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      thicknessButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentThickness = btn.getAttribute('data-thickness');
      updateMatcherDisplay();
    });
  });


  // =========================================================================
  // 5. FILTERABLE MEDICAL PORTFOLIO
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeInCard 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  // =========================================================================
  // 6. PAN-INDIA LOGISTICS & BIG COMPANY LOCATION MAP
  // =========================================================================
  const hubData = {
    gurugram: {
      name: 'GR Healthaids Pvt. Ltd.',
      badge: 'Corporate Location',
      address: 'Golf Course Road, Sector 43, Gurugram, Delhi NCR',
      note: 'Approximate Location Indicator (Executive Headquarters)',
      osmBbox: '77.0600%2C28.4420%2C77.1260%2C28.4840',
      marker: '28.4635%2C77.0935',
      mapUrl: 'https://www.openstreetmap.org/?mlat=28.4635&mlon=77.0935#map=14/28.4635/77.0935'
    },
    delhi: {
      name: 'New Delhi Operations Hub',
      badge: 'Cold-Chain Terminal',
      address: 'Central Logistics & Distribution Terminal, Delhi NCR',
      note: 'Same-Day Operating Room Express Fulfillment Center',
      osmBbox: '77.1500%2C28.5600%2C77.2600%2C28.6600',
      marker: '28.6139%2C77.2090',
      mapUrl: 'https://www.openstreetmap.org/?mlat=28.6139&mlon=77.2090#map=13/28.6139/77.2090'
    },
    mumbai: {
      name: 'Mumbai Regional Logistics Center',
      badge: 'Western Healthcare Corridor',
      address: 'Servicing Maharashtra, Gujarat & Western Corridors',
      note: 'Next-Flight Emergency Sterile Matrix Dispatch',
      osmBbox: '72.8200%2C18.9800%2C72.9300%2C19.0800',
      marker: '19.0330%2C72.8700',
      mapUrl: 'https://www.openstreetmap.org/?mlat=19.0330&mlon=72.8700#map=13/19.0330/72.8700'
    },
    bengaluru: {
      name: 'Bengaluru Southern Corridor',
      badge: 'Southern Operations Hub',
      address: 'Servicing Karnataka, Tamil Nadu, Telangana & Kerala',
      note: 'Dedicated Clinical Engineering & Field Support',
      osmBbox: '77.5300%2C12.9200%2C77.6500%2C13.0200',
      marker: '12.9716%2C77.5946',
      mapUrl: 'https://www.openstreetmap.org/?mlat=12.9716&mlon=77.5946#map=13/12.9716/77.5946'
    }
  };

  let osmMapUnlocked = false;
  window.activateHub = (hubKey) => {
    const data = hubData[hubKey] || hubData.gurugram;
    const mapFrame = document.getElementById('company-map-frame');
    const headerAddr = document.getElementById('map-header-address');
    const cardTitle = document.querySelector('.pointer-company-name');
    const cardBadge = document.querySelector('.pointer-corp-badge');
    const cardAddr = document.getElementById('pointer-card-address');
    const mapLink = document.getElementById('pointer-map-link');

    if (mapFrame) {
      const targetUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${data.osmBbox}&layer=mapnik&marker=${data.marker}`;
      mapFrame.dataset.src = targetUrl;
      if (osmMapUnlocked) {
        mapFrame.src = targetUrl;
      }
    }
    if (headerAddr) headerAddr.textContent = data.address;
    if (cardTitle) cardTitle.textContent = data.name;
    if (cardBadge) cardBadge.textContent = data.badge;
    if (cardAddr) cardAddr.innerHTML = `<i class="fas fa-compass text-teal"></i> ${data.address}`;
    if (mapLink) mapLink.href = data.mapUrl;

    document.querySelectorAll('.hub-item').forEach(item => {
      const isTarget = item.id === `hub-item-${hubKey}` || item.getAttribute('onclick')?.includes(hubKey);
      item.classList.toggle('active', !!isTarget);
    });

    document.querySelectorAll('.map-hub-btn').forEach(btn => {
      const isTarget = btn.id === `hub-btn-${hubKey}` || btn.getAttribute('onclick')?.includes(hubKey);
      btn.classList.toggle('active', !!isTarget);
    });
  };


  // =========================================================================
  // 7. SPECIFICATION MODALS & QUICK PREVIEWS
  // =========================================================================
  const specModal = document.getElementById('spec-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalBodyContent = document.getElementById('modal-body-content');

  const modalDatabase = {
    matriderm: {
      title: 'MatriDerm® Dermal Matrix — Complete Clinical Monograph',
      sub: 'MedSkin Solutions Dr. Suwelack AG (Germany) • National Distributor: GR Healthaids Pvt. Ltd.',
      html: `
        <div style="display: flex; gap: 1.5rem; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid #e2e8f0; flex-wrap: wrap;">
          <img src="assets/FV_Logo_matridermR.png" alt="MatriDerm Official Brand Logo" style="max-height: 38px; width: auto; object-fit: contain;">
          <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
            <span style="background: rgba(30,184,201,0.12); color: var(--teal); border: 1px solid rgba(30,184,201,0.3); padding: 0.35rem 0.8rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 700;">
              <i class="fas fa-certificate"></i> Exclusive India Distributor
            </span>
            <span style="background: #f1f5f9; color: var(--navy); border: 1px solid #cbd5e1; padding: 0.35rem 0.8rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 700;">
              <i class="fas fa-shield-halved"></i> CDSCO Regulated
            </span>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
          <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <strong style="font-size: 0.8125rem; color: var(--navy); display: block;">Available Thicknesses</strong>
            <span style="font-size: 0.875rem; color: #475569;">1 mm (Classic), 2 mm, Fenestrated, Flex Formats</span>
          </div>
          <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <strong style="font-size: 0.8125rem; color: var(--navy); display: block;">Patented Technology</strong>
            <span style="font-size: 0.875rem; color: #475569;">Advanced CryoSafe® Method (No Chemical Cross-Linking)</span>
          </div>
          <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <strong style="font-size: 0.8125rem; color: var(--navy); display: block;">Surgical Procedure</strong>
            <span style="font-size: 0.875rem; color: #475569;">One-Step & Multi-Step Dermal Reconstruction</span>
          </div>
          <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <strong style="font-size: 0.8125rem; color: var(--navy); display: block;">Biological Composition</strong>
            <span style="font-size: 0.875rem; color: #475569;">Native Bovine Collagen Types I, III, V + Alpha-Elastin</span>
          </div>
        </div>

        <h5 style="color: var(--navy); font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem;">Scientific Rationale & Proven Benefits (MatriDerm.com)</h5>
        <ul style="list-style: disc; padding-left: 1.25rem; color: #475569; font-size: 0.875rem; line-height: 1.6; margin-bottom: 1.5rem;">
          <li><strong>Preserves Natural Skin Closeness:</strong> CryoSafe® preservation maintains native structural hierarchy with high open porosity.</li>
          <li><strong>Accelerates Revascularization:</strong> Rapidly stimulates host capillary invasion and functional neodermis formation (Schmidt et al., <em>Ann Plast Surg</em> 2017).</li>
          <li><strong>Limits Wound Contraction:</strong> Inhibits α-SMA myofibroblast differentiation, dramatically reducing hyper-contracture and scarring (Dill & Moergelin, <em>Int Wound J</em> 2020).</li>
          <li><strong>True One-Step Grafting:</strong> Enables simultaneous application of MatriDerm with a split-thickness skin graft (STSG), saving OR time and donor morbidity.</li>
          <li><strong>Proven in Chronic Ulcers:</strong> Accelerates healing and closure in complex diabetic foot ulcers and hard-to-heal wounds (Jeon et al., <em>Arch Plast Surg</em> 2013).</li>
        </ul>

        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="https://www.grhindia.in/_files/ugd/ce3761_f377b43b07f4446da9f1e68eb15dfe5a.pdf" target="_blank" rel="noopener" class="btn btn-navy" style="font-size: 0.875rem;">
            <i class="fas fa-file-pdf"></i> Download Official Brochure (PDF)
          </a>
          <a href="https://matriderm.com/" target="_blank" rel="noopener" class="btn btn-teal" style="font-size: 0.875rem;">
            <i class="fas fa-external-link-alt"></i> Visit Official MatriDerm.com
          </a>
        </div>
      `
    },
    natrox: {
      title: 'NATROX® O₂ Continuous Topical Oxygen Therapy (cTOT)',
      sub: 'Inotec AMD Ltd (Cambridge, UK & USA) • National Distributor: GR Healthaids Pvt. Ltd.',
      html: `
        <div style="display: flex; gap: 1.5rem; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; padding-bottom: 1.25rem; border-bottom: 1px solid #e2e8f0; flex-wrap: wrap;">
          <img src="assets/natrox-wound-care-logo.png" alt="NATROX Wound Care Official Logo" style="max-height: 48px; width: auto; object-fit: contain;">
          <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
            <span style="background: rgba(30,184,201,0.12); color: var(--teal); border: 1px solid rgba(30,184,201,0.3); padding: 0.35rem 0.8rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 700;">
              <i class="fas fa-certificate"></i> Official India Distributor
            </span>
            <span style="background: #f1f5f9; color: var(--navy); border: 1px solid #cbd5e1; padding: 0.35rem 0.8rem; border-radius: 9999px; font-size: 0.8rem; font-weight: 700;">
              <i class="fas fa-shield-halved"></i> CDSCO Regulated
            </span>
          </div>
        </div>

        <div style="display: flex; gap: 1.25rem; align-items: center; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.25rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
          <img src="assets/natrox-in-hand.png" alt="NATROX O2 Device in Hand" style="max-height: 110px; width: auto; object-fit: contain; border-radius: 8px;">
          <div style="flex: 1; min-width: 200px;">
            <h4 style="color: var(--navy); font-size: 1.1rem; font-weight: 800; margin-bottom: 0.25rem;">Continuous Humidified Oxygen (13 ml/hr)</h4>
            <p style="font-size: 0.8125rem; color: #64748b; line-height: 1.5; margin: 0;">
              An electrochemical generator produces continuous 98% pure oxygen from ambient air, delivering it directly to the wound base via a flexible, sterile Oxygen Delivery System (ODS) ring.
            </p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.85rem; margin-bottom: 1.5rem;">
          <div style="background: #f8fafc; padding: 0.85rem 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <strong style="font-size: 0.8125rem; color: var(--navy); display: block;">Therapy Delivery</strong>
            <span style="font-size: 0.875rem; color: #475569;">Continuous Topical Oxygen Therapy (cTOT) 24/7</span>
          </div>
          <div style="background: #f8fafc; padding: 0.85rem 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <strong style="font-size: 0.8125rem; color: var(--navy); display: block;">Oxygen Flow Rate</strong>
            <span style="font-size: 0.875rem; color: #475569;">13 ml/hour flow rate, ≥98% pure humidified O₂</span>
          </div>
          <div style="background: #f8fafc; padding: 0.85rem 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <strong style="font-size: 0.8125rem; color: var(--navy); display: block;">Device Portability</strong>
            <span style="font-size: 0.875rem; color: #475569;">~140g wearable, completely silent & pocketable</span>
          </div>
          <div style="background: #f8fafc; padding: 0.85rem 1rem; border-radius: 8px; border: 1px solid #e2e8f0;">
            <strong style="font-size: 0.8125rem; color: var(--navy); display: block;">Power Source</strong>
            <span style="font-size: 0.875rem; color: #475569;">Dual smart Li-ion batteries (24-hour swap cycle)</span>
          </div>
        </div>

        <h5 style="color: var(--navy); font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem;">Clinical Indications & Mechanism</h5>
        <ul style="list-style: disc; padding-left: 1.25rem; color: #475569; font-size: 0.875rem; line-height: 1.6; margin-bottom: 1.25rem;">
          <li><strong>Diabetic Foot Ulcers (DFUs):</strong> Reverses persistent wound hypoxia, stimulates neovascularization, and reduces amputation risks.</li>
          <li><strong>Venous Leg Ulcers (VLUs):</strong> Seamlessly compatible under standard multi-layer compression bandages.</li>
          <li><strong>Refractory Non-Healing Wounds:</strong> Overcomes stagnation in non-responsive chronic wounds where standard of care has failed.</li>
          <li><strong>Post-Surgical Dehiscent Wounds:</strong> Accelerates granulation and closure in surgical wounds with compromised healing.</li>
          <li><strong>Pressure Injuries (Stages II–IV):</strong> Speeds up healing and relieves chronic wound-associated pain.</li>
        </ul>

        <h5 style="color: var(--navy); font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem;">Clinical Trial Validation (NICE Guidance MIB208)</h5>
        <p style="font-size: 0.875rem; color: #475569; line-height: 1.6; margin-bottom: 1.5rem;">
          Evaluated by the UK National Institute for Health and Care Excellence (<strong>NICE Medtech Innovation Briefing MIB208</strong>). A gold-standard multi-centre RCT published in the <em>Journal of Wound Care</em> demonstrated a <strong>71% healing rate</strong> in the NATROX® group vs 36% in the placebo group for non-healing chronic diabetic foot ulcers.
        </p>

        <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="https://www.natroxwoundcare.com/" target="_blank" rel="noopener" class="btn btn-teal" style="font-size: 0.875rem;">
            <i class="fas fa-external-link-alt"></i> Visit NATROX® Global Official Site
          </a>
          <button class="btn btn-navy" style="font-size: 0.875rem;" onclick="closeSpecModal(); requestProductQuote('NATROX® O2 Continuous Topical Oxygen Therapy');">
            <i class="fas fa-file-invoice"></i> Request Hospital Trial / Demo
          </button>
        </div>
      `
    }
  };

  window.openSpecModal = (type) => {
    const data = modalDatabase[type] || modalDatabase['matriderm'];
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalSubtitle) modalSubtitle.textContent = data.sub;
    if (modalBodyContent) modalBodyContent.innerHTML = data.html;
    if (specModal) specModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeSpecModal = () => {
    if (specModal) specModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (specModal) {
    specModal.addEventListener('click', (e) => {
      if (e.target === specModal) closeSpecModal();
    });
  }

  const quickSpecBtn = document.getElementById('quick-spec-btn');
  if (quickSpecBtn) {
    quickSpecBtn.addEventListener('click', () => {
      window.openSpecModal('matriderm');
    });
  }

  const heroSampleModalBtn = document.getElementById('hero-sample-modal-btn');
  if (heroSampleModalBtn) {
    heroSampleModalBtn.addEventListener('click', () => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        const nameField = document.getElementById('full-name');
        if (nameField) nameField.focus();
      }
    });
  }

  window.requestProductQuote = (productName) => {
    window.closeSpecModal();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      const productSelect = document.getElementById('product-interest');
      if (productSelect) {
        for (let i = 0; i < productSelect.options.length; i++) {
          if (productSelect.options[i].text.toLowerCase().includes(productName.toLowerCase())) {
            productSelect.selectedIndex = i;
            break;
          }
        }
      }
      const messageField = document.getElementById('message-content');
      if (messageField) {
        messageField.value = `Inquiring about institutional procurement and surgeon samples for ${productName}.`;
        messageField.focus();
      }
    }
  };


  // =========================================================================
  // 8. GST SAVINGS CALCULATOR MODAL
  // =========================================================================
  window.openGstCalculator = () => {
    if (modalTitle) modalTitle.textContent = 'Hospital Wound Care GST Reform Savings Calculator';
    if (modalSubtitle) modalSubtitle.textContent = 'Quantify direct savings from 12% to 5% GST Reduction';
    if (modalBodyContent) {
      modalBodyContent.innerHTML = `
        <div style="background: #f8fafc; padding: 1.5rem; border-radius: 12px; border: 1px solid #e2e8f0; margin-bottom: 1.5rem;">
          <label style="font-size: 0.875rem; font-weight: 700; color: var(--navy); display: block; margin-bottom: 0.5rem;">
            Estimated Monthly Hospital Wound Care & Dermal Matrix Spend (₹ in Lakhs):
          </label>
          <div style="display: flex; gap: 0.75rem;">
            <input type="number" id="calc-spend-input" value="10" min="1" max="500" class="form-input" style="font-size: 1.15rem; font-weight: 700;">
            <button class="btn btn-teal" onclick="calculateSavings()">
              Calculate
            </button>
          </div>
        </div>

        <div id="calc-results-display" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; text-align: center; margin-bottom: 1.5rem;">
          <div style="background: rgba(30, 184, 201, 0.08); border: 1.5px solid var(--teal); padding: 1.25rem; border-radius: 10px;">
            <span style="font-size: 0.75rem; color: var(--navy); font-weight: 700; text-transform: uppercase;">Direct Monthly Savings</span>
            <div id="monthly-savings-num" style="font-size: 1.75rem; font-weight: 900; color: var(--teal); font-family: var(--font-heading);">
              ₹ 70,000
            </div>
            <span style="font-size: 0.75rem; color: var(--navy);">Passed to patients & institution</span>
          </div>

          <div style="background: rgba(26, 69, 120, 0.06); border: 1.5px solid var(--navy); padding: 1.25rem; border-radius: 10px;">
            <span style="font-size: 0.75rem; color: var(--navy); font-weight: 700; text-transform: uppercase;">Annual Budget Relief</span>
            <div id="annual-savings-num" style="font-size: 1.75rem; font-weight: 900; color: var(--navy); font-family: var(--font-heading);">
              ₹ 8,40,000
            </div>
            <span style="font-size: 0.75rem; color: var(--navy);">Per annum savings</span>
          </div>
        </div>

        <p style="font-size: 0.8125rem; color: #64748b; line-height: 1.5; margin-bottom: 1rem;">
          *Under the Central Drugs Standard Control Organization (CDSCO) directive effective September 22, 2025, GST on wound care and medical devices decreased from 12% to 5%. GRH ensures 100% of this tax rationalization benefit is reflected in all institutional rate contracts.
        </p>

        <button class="btn btn-navy" style="width: 100%;" onclick="requestProductQuote('GST 5% Contract')">
          <i class="fas fa-file-contract"></i> Inquire Revised Hospital Rate Contract
        </button>
      `;
    }
    if (specModal) specModal.classList.add('active');
  };

  window.calculateSavings = () => {
    const input = document.getElementById('calc-spend-input');
    const monthlyDisplay = document.getElementById('monthly-savings-num');
    const annualDisplay = document.getElementById('annual-savings-num');

    const spendLakhs = parseFloat(input?.value || 10);
    const monthlySavings = (spendLakhs * 100000 * 0.07);
    const annualSavings = monthlySavings * 12;

    if (monthlyDisplay) monthlyDisplay.textContent = `₹ ${monthlySavings.toLocaleString('en-IN')}`;
    if (annualDisplay) annualDisplay.textContent = `₹ ${annualSavings.toLocaleString('en-IN')}`;
  };


  // =========================================================================
  // 9. REQUISITION FORM SUBMISSION
  // =========================================================================
  window.handleFormSubmit = (event) => {
    event.preventDefault();

    const form = document.getElementById('requisition-form');
    const consentCb = document.getElementById('requisition-consent');
    if (consentCb && !consentCb.checked) {
      consentCb.focus();
      return;
    }
    const banner = document.getElementById('form-success-banner');
    const ticketText = document.getElementById('success-ticket-text');
    const submitBtn = document.getElementById('submit-btn');

    const name = document.getElementById('full-name')?.value;
    const randomTicket = Math.floor(1000 + Math.random() * 9000);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Requisition...';
    }

    setTimeout(() => {
      if (ticketText) {
        ticketText.textContent = `Thank you, ${name}! Ticket reference #GRH-${randomTicket} has been generated. Our national clinical manager will connect with your hospital within 2 hours.`;
      }

      if (banner) {
        banner.classList.add('active');
        banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      if (form) form.reset();

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Submitted Successfully';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Requisition / Partner Inquiry';
        }
      }, 5000);
    }, 700);
  };

  // =========================================================================
  // 12. OUR CUSTOMERS CATEGORY FILTER
  // =========================================================================
  const customerFilterBtns = document.querySelectorAll('.customer-filter-btn');
  const customerCards = document.querySelectorAll('.customer-logo-card');

  if (customerFilterBtns.length && customerCards.length) {
    customerFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        customerFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        customerCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
            card.classList.remove('fade-in');
            void card.offsetWidth; // trigger reflow for animation restart
            card.classList.add('fade-in');
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // =========================================================================
  // 13. DPDP ACT 2023 / GDPR / EPRIVACY / CCPA CONSENT & MAP GATE
  // =========================================================================
  const CONSENT_KEY = 'grh_consent_v1';
  const gpcEnabled = Boolean(navigator.globalPrivacyControl);
  const cookieBanner = document.getElementById('grh-cookie-banner');
  const cookieModal = document.getElementById('grh-cookie-modal');
  const legalModal = document.getElementById('grh-legal-modal');
  const legalBody = document.getElementById('grh-legal-body');
  const toggleFunctional = document.getElementById('grh-toggle-functional');
  const toggleAnalytics = document.getElementById('grh-toggle-analytics');
  const gpcNote = document.getElementById('grh-gpc-note');
  const mapOverlay = document.getElementById('map-consent-overlay');
  const mapFrameEl = document.getElementById('company-map-frame');
  const loadMapBtn = document.getElementById('load-osm-map-btn');

  const unlockOsmMap = () => {
    osmMapUnlocked = true;
    if (mapFrameEl && mapFrameEl.dataset.src && !mapFrameEl.getAttribute('src')) {
      mapFrameEl.src = mapFrameEl.dataset.src;
    }
    if (mapOverlay) mapOverlay.setAttribute('hidden', '');
  };

  if (loadMapBtn) {
    loadMapBtn.addEventListener('click', unlockOsmMap);
  }

  const readConsent = () => {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_KEY}=([^;]*)`));
    if (match) {
      try { return JSON.parse(decodeURIComponent(match[1])); } catch (_) {}
    }
    return null;
  };

  const applyConsentEffects = (prefs) => {
    if (prefs && prefs.functional) {
      unlockOsmMap();
    }
  };

  const writeConsent = (prefs) => {
    const payload = {
      necessary: true,
      functional: Boolean(prefs.functional),
      analytics: Boolean(prefs.analytics),
      gpcApplied: gpcEnabled,
      updatedAt: new Date().toISOString()
    };
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${CONSENT_KEY}=${encodeURIComponent(JSON.stringify(payload))}; Max-Age=15552000; Path=/; SameSite=Lax${secure}`;
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(payload)); } catch (_) {}
    if (cookieBanner) cookieBanner.setAttribute('hidden', '');
    applyConsentEffects(payload);
    return payload;
  };

  const openGrhModal = (el) => { if (el) el.classList.add('active'); };
  const closeGrhModal = (el) => { if (el) el.classList.remove('active'); };

  const openCookiePrefs = () => {
    const curr = readConsent() || { functional: false, analytics: false };
    if (toggleFunctional) toggleFunctional.checked = gpcEnabled ? false : Boolean(curr.functional);
    if (toggleAnalytics) toggleAnalytics.checked = gpcEnabled ? false : Boolean(curr.analytics);
    if (gpcNote) {
      if (gpcEnabled) gpcNote.removeAttribute('hidden');
      else gpcNote.setAttribute('hidden', '');
    }
    openGrhModal(cookieModal);
  };

  const legalDocs = {
    privacy: `
      <div class="grh-legal-doc">
        <h4>Data Fiduciary &amp; Purpose (India DPDP Act 2023 / GDPR)</h4>
        <p><strong>GR Healthaids Pvt. Ltd.</strong> (Golf Course Road, Sector 43, Gurugram, Delhi NCR, India) collects requisition form details (name, institution, email, phone, clinical requirements) strictly to process hospital requisitions, clinical sample requests, and distributor enquiries.</p>
        <h4>Consent &amp; Withdrawal</h4>
        <p>Optional map embeds and browser storage operate only on your explicit consent. You may withdraw or update consent anytime via <strong>Cookie Settings</strong> in the footer.</p>
        <h4>Grievance Officer &amp; Data Rights</h4>
        <p>Contact <strong>info@healthaids.in</strong> or <strong>+91-9615961587 / 0124-4258167</strong> to request access, correction, or erasure of personal data. We honor browser <strong>Global Privacy Control (GPC)</strong> signals and never sell personal data.</p>
      </div>
    `,
    cookies: `
      <div class="grh-legal-doc">
        <h4>Cookie &amp; Third-Party Embed Policy</h4>
        <ul>
          <li><strong>Strictly Necessary:</strong> Stores your consent choice (<code>grh_consent_v1</code>, 180 days).</li>
          <li><strong>Functional &amp; External Maps (Opt-In):</strong> Controls loading of the interactive OpenStreetMap locator.</li>
          <li><strong>Analytics (Opt-In):</strong> Off by default until explicitly enabled.</li>
          <li><strong>UI Icon CDN:</strong> Uses FontAwesome static stylesheet (<code>cdnjs.cloudflare.com</code>) without tracking cookies.</li>
        </ul>
      </div>
    `,
    terms: `
      <div class="grh-legal-doc">
        <h4>Terms, Medical Disclaimer &amp; Grievance Redressal</h4>
        <p>Product information regarding MatriDerm&reg; Dermal Matrix and NATROX&reg; O&#x2082; Continuous Topical Oxygen Therapy is intended for qualified healthcare professionals and hospital procurement teams in accordance with CDSCO regulations and official Instructions for Use (IFU).</p>
        <h4>Grievance Officer (DPDP Act 2023 &amp; IT Rules)</h4>
        <p>GR Healthaids Pvt. Ltd. &bull; Email: <strong>info@healthaids.in</strong> &bull; Phone: <strong>+91-9615961587</strong>.</p>
      </div>
    `
  };

  const existing = readConsent();
  if (!existing) {
    if (gpcEnabled) writeConsent({ functional: false, analytics: false });
    else if (cookieBanner) cookieBanner.removeAttribute('hidden');
  } else {
    applyConsentEffects(existing);
  }

  document.getElementById('grh-accept-btn')?.addEventListener('click', () => writeConsent({ functional: true, analytics: true }));
  document.getElementById('grh-reject-btn')?.addEventListener('click', () => writeConsent({ functional: false, analytics: false }));
  document.getElementById('grh-customize-btn')?.addEventListener('click', openCookiePrefs);
  document.getElementById('grh-cookie-prefs-btn')?.addEventListener('click', openCookiePrefs);

  document.getElementById('grh-modal-accept')?.addEventListener('click', () => { writeConsent({ functional: true, analytics: true }); closeGrhModal(cookieModal); });
  document.getElementById('grh-modal-reject')?.addEventListener('click', () => { writeConsent({ functional: false, analytics: false }); closeGrhModal(cookieModal); });
  document.getElementById('grh-modal-save')?.addEventListener('click', () => {
    writeConsent({ functional: toggleFunctional?.checked, analytics: toggleAnalytics?.checked });
    closeGrhModal(cookieModal);
  });
  document.getElementById('grh-cookie-modal-close')?.addEventListener('click', () => closeGrhModal(cookieModal));
  document.getElementById('grh-legal-modal-close')?.addEventListener('click', () => closeGrhModal(legalModal));
  cookieModal?.addEventListener('click', (e) => { if (e.target === cookieModal) closeGrhModal(cookieModal); });
  legalModal?.addEventListener('click', (e) => { if (e.target === legalModal) closeGrhModal(legalModal); });

  document.querySelectorAll('[data-open-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!legalBody) return;
      legalBody.innerHTML = legalDocs[btn.dataset.openLegal] || legalDocs.privacy;
      openGrhModal(legalModal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeGrhModal(cookieModal);
      closeGrhModal(legalModal);
    }
  });
});
