/**
 * GAURAV BHATT - PORTFOLIO INTERACTIVITY & LIVE BI SIMULATOR
 */

// Global Chart Instances
let trendChartInstance = null;
let categoryChartInstance = null;
let currentBIPage = 'executive';

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initTypingEffect();
  initMobileMenu();
  initBIDashboard();
});

/* ==========================================================
   1. THEME TOGGLE (DARK / LIGHT MODE)
   ========================================================== */
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const htmlEl = document.documentElement;
  
  // Check stored preference or default to dark
  const savedTheme = localStorage.getItem('gb-theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', newTheme);
      localStorage.setItem('gb-theme', newTheme);

      // Re-render charts with updated theme palette colors
      updateChartThemePalette();
    });
  }
}

/* ==========================================================
   2. TYPING EFFECT IN HERO
   ========================================================== */
function initTypingEffect() {
  const words = [
    'Data Analytics & BI',
    'SQL Server & Medallion DW',
    'Interactive Power BI Dashboards',
    'T-SQL ETL Pipelines & DAX',
    'AI-Assisted Software Systems'
  ];
  const typingTextEl = document.getElementById('typingText');
  if (!typingTextEl) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 90;
  const deletingSpeed = 45;
  const pauseTime = 1600;

  function type() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      typingTextEl.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(type, pauseTime);
        return;
      }
    } else {
      typingTextEl.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
  }

  type();
}

/* ==========================================================
   3. MOBILE NAVIGATION MENU
   ========================================================== */
function initMobileMenu() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.classList.toggle('open', isOpen);
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close when clicking any nav link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close when clicking outside of nav menu
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
        navLinks.classList.remove('open');
        mobileToggle.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

/* ==========================================================
   4. INTERACTIVE LIVE BI SIMULATOR (POWER BI MOCKUP)
   ========================================================== */
const biDatasets = {
  executive: {
    title: 'Monthly Revenue Trajectory & Target Forecast',
    subtitle: 'Aggregated via Gold Layer dimensional model with rolling 30-day forecast',
    secTitle: 'Revenue Contribution by Category',
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    primaryData: [92, 105, 118, 114, 132, 145, 162, 178, 195, 210], // In Lakhs / Units
    targetData:  [90, 100, 110, 120, 130, 140, 155, 170, 185, 200],
    categoryLabels: ['Electronics & IoT', 'Mining Systems', 'Industrial Hardware', 'SaaS Solutions', 'Maintenance'],
    categoryData: [38, 26, 18, 12, 6],
    kpis: {
      revenue: '₹14.82 M',
      revenueTrend: '+18.4% vs prev period',
      aov: '₹4,285',
      aovTrend: '+6.2% margin expansion',
      customers: '3,458',
      customersTrend: '+12.1% net retention',
      units: '28,940',
      unitsTrend: '99.2% on-time delivery'
    }
  },
  customer: {
    title: 'Customer Cohort Acquisition & Lifetime Value (LTV)',
    subtitle: 'Segmented customer counts across acquisition channels and retention',
    secTitle: 'Customer Segment Distribution',
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    primaryData: [210, 245, 280, 310, 390, 420, 480, 530, 590, 640],
    targetData:  [200, 230, 260, 300, 350, 400, 450, 500, 550, 600],
    categoryLabels: ['Enterprise B2B', 'Mid-Market', 'Government & PSU', 'Direct Retail', 'Contractors'],
    categoryData: [45, 25, 15, 10, 5],
    kpis: {
      revenue: '₹9.45 M',
      revenueTrend: '+22.1% enterprise tier',
      aov: '₹12,450',
      aovTrend: '+14.8% high-tier skew',
      customers: '1,280',
      customersTrend: '+94.5% retention rate',
      units: '14,320',
      unitsTrend: '98.7% contract fulfillment'
    }
  },
  product: {
    title: 'Top-N Product SKU Velocity & Margin Yield',
    subtitle: 'Product hierarchy performance ranking derived from FactSales & DimProduct',
    secTitle: 'Margin Yield by Hierarchy',
    labels: ['SKU-Alpha', 'SKU-Beta', 'SKU-Gamma', 'SKU-Delta', 'SKU-Epsilon', 'SKU-Zeta', 'SKU-Eta'],
    primaryData: [420, 380, 310, 260, 190, 150, 120],
    targetData:  [400, 350, 300, 250, 200, 160, 110],
    categoryLabels: ['High Margin (>40%)', 'Core Standard (25-40%)', 'Volume Low-Margin (<25%)'],
    categoryData: [52, 34, 14],
    kpis: {
      revenue: '₹18.20 M',
      revenueTrend: '+15.7% top-selling SKUs',
      aov: '₹3,890',
      aovTrend: '+4.1% basket diversity',
      customers: '4,120',
      customersTrend: '+18.9% recurring buyers',
      units: '42,600',
      unitsTrend: '0.4% return rate'
    }
  }
};

function getChartColors() {
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  return {
    primary: isDark ? '#38bdf8' : '#0284c7',
    primaryFill: isDark ? 'rgba(56, 189, 248, 0.15)' : 'rgba(2, 132, 199, 0.1)',
    target: isDark ? '#fbbf24' : '#d97706',
    grid: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
    text: isDark ? '#94a3b8' : '#64748b',
    catColors: isDark 
      ? ['#38bdf8', '#818cf8', '#34d399', '#fbbf24', '#f43f5e']
      : ['#0284c7', '#6366f1', '#10b981', '#f59e0b', '#e11d48']
  };
}

function initBIDashboard() {
  renderBIDashboard('executive');
}

function renderBIDashboard(pageKey) {
  currentBIPage = pageKey;
  const data = biDatasets[pageKey];
  if (!data) return;

  // Update Headers
  const mainTitleEl = document.getElementById('mainChartTitle');
  const secTitleEl = document.getElementById('secondaryChartTitle');
  if (mainTitleEl) mainTitleEl.textContent = data.title;
  if (secTitleEl) secTitleEl.textContent = data.secTitle;

  // Update KPIs
  updateKPIDisplay(data.kpis);

  // Render Charts
  const colors = getChartColors();
  const trendCtx = document.getElementById('biTrendChart')?.getContext('2d');
  const catCtx = document.getElementById('biCategoryChart')?.getContext('2d');

  if (trendChartInstance) trendChartInstance.destroy();
  if (categoryChartInstance) categoryChartInstance.destroy();

  if (trendCtx) {
    trendChartInstance = new Chart(trendCtx, {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: [
          {
            label: 'Actual Performance',
            data: data.primaryData,
            borderColor: colors.primary,
            backgroundColor: colors.primaryFill,
            borderWidth: 2.5,
            fill: true,
            tension: 0.35,
            pointBackgroundColor: colors.primary,
            pointRadius: 4,
            pointHoverRadius: 6
          },
          {
            label: 'Target KPI / Budget',
            data: data.targetData,
            borderColor: colors.target,
            borderDash: [5, 5],
            borderWidth: 1.8,
            fill: false,
            tension: 0.2,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: colors.text,
              font: { family: 'Inter', size: 12 }
            }
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            padding: 10
          }
        },
        scales: {
          x: {
            grid: { color: colors.grid },
            ticks: { color: colors.text, font: { family: 'Inter' } }
          },
          y: {
            grid: { color: colors.grid },
            ticks: { color: colors.text, font: { family: 'Inter' } }
          }
        }
      }
    });
  }

  if (catCtx) {
    categoryChartInstance = new Chart(catCtx, {
      type: 'doughnut',
      data: {
        labels: data.categoryLabels,
        datasets: [{
          data: data.categoryData,
          backgroundColor: colors.catColors,
          borderWidth: 1.5,
          borderColor: document.documentElement.getAttribute('data-theme') === 'light' ? '#fff' : '#111827'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              color: colors.text,
              font: { family: 'Inter', size: 11 }
            }
          }
        },
        cutout: '62%'
      }
    });
  }
}

function updateKPIDisplay(kpis) {
  const rev = document.getElementById('kpiRevenue');
  const revTrend = document.getElementById('kpiRevenueTrend');
  const aov = document.getElementById('kpiAOV');
  const aovTrend = document.getElementById('kpiAovTrend');
  const cust = document.getElementById('kpiCustomers');
  const custTrend = document.getElementById('kpiCustTrend');
  const units = document.getElementById('kpiUnits');
  const unitsTrend = document.getElementById('kpiUnitsTrend');

  if (rev) rev.textContent = kpis.revenue;
  if (revTrend) revTrend.innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> ${kpis.revenueTrend}`;
  if (aov) aov.textContent = kpis.aov;
  if (aovTrend) aovTrend.innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> ${kpis.aovTrend}`;
  if (cust) cust.textContent = kpis.customers;
  if (custTrend) custTrend.innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> ${kpis.customersTrend}`;
  if (units) units.textContent = kpis.units;
  if (unitsTrend) unitsTrend.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${kpis.unitsTrend}`;
}

// Switch between 3 pages of the Power BI report
function switchBIPage(pageKey) {
  document.querySelectorAll('.bi-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.page === pageKey);
  });
  renderBIDashboard(pageKey);
}

// React to Filter Changes (Period / Region)
function updateBIDashboard() {
  const period = document.getElementById('biPeriodFilter')?.value;
  const region = document.getElementById('biRegionFilter')?.value;

  // Multiplier logic simulating filtered dimensional slice
  let multiplier = 1.0;
  if (period === 'q3') multiplier *= 0.85;
  if (period === 'q2') multiplier *= 0.72;
  if (period === 'q1') multiplier *= 0.65;

  if (region === 'north') multiplier *= 0.38;
  if (region === 'south') multiplier *= 0.28;
  if (region === 'west') multiplier *= 0.22;
  if (region === 'east') multiplier *= 0.12;

  const base = biDatasets[currentBIPage];
  if (!base) return;

  const adjustedPrimary = base.primaryData.map(v => Math.round(v * multiplier));
  const adjustedTarget = base.targetData.map(v => Math.round(v * multiplier));

  if (trendChartInstance) {
    trendChartInstance.data.datasets[0].data = adjustedPrimary;
    trendChartInstance.data.datasets[1].data = adjustedTarget;
    trendChartInstance.update();
  }

  // Update dynamic numbers
  const revEl = document.getElementById('kpiRevenue');
  if (revEl) {
    const rawRevNum = (14.82 * multiplier).toFixed(2);
    revEl.textContent = `₹${rawRevNum} M`;
  }

  showToast(`Applied filters: ${period.toUpperCase()} · Region: ${region.toUpperCase()}`);
}

function resetBIFilters() {
  const pFilter = document.getElementById('biPeriodFilter');
  const rFilter = document.getElementById('biRegionFilter');
  if (pFilter) pFilter.value = 'ytd';
  if (rFilter) rFilter.value = 'all';
  renderBIDashboard(currentBIPage);
  showToast('Filters reset to default view.');
}

function updateChartThemePalette() {
  renderBIDashboard(currentBIPage);
}

/* ==========================================================
   5. CODE TABS (PROJECT SECTION)
   ========================================================= */
function showCodeTab(evt, tabId) {
  const parent = evt.currentTarget.closest('.code-preview-tabs');
  if (!parent) return;

  parent.querySelectorAll('.code-tab-btn').forEach(btn => btn.classList.remove('active'));
  parent.querySelectorAll('.code-tab-content').forEach(content => content.classList.remove('active'));

  evt.currentTarget.classList.add('active');
  const target = parent.querySelector(`#${tabId}`);
  if (target) target.classList.add('active');
}

/* ==========================================================
   6. CLIPBOARD COPY & TOAST NOTIFICATION
   ========================================================= */
function copyContact(text, successMsg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg || 'Copied to clipboard!');
    }).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(successMsg || 'Copied to clipboard!');
  } catch (err) {
    showToast('Failed to copy. Please manually select.');
  }
  document.body.removeChild(textArea);
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.innerHTML = `<i class="fa-solid fa-check-circle" style="color:var(--accent);"></i> ${message}`;
  toast.classList.remove('hidden');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

/* ==========================================================
   7. CONTACT FORM SUBMIT (DIRECT INBOX DELIVERY)
   ========================================================= */
async function handleFormSubmit(e) {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const btnText = document.getElementById('btnText');
  const btnLoading = document.getElementById('btnLoading');
  const feedback = document.getElementById('formFeedback');

  const name = document.getElementById('senderName')?.value.trim() || 'Prospective Employer';
  const inquiryType = document.getElementById('inquiryType')?.value || 'Portfolio Inquiry';
  const subject = document.getElementById('msgSubject')?.value.trim();
  const formattedSubject = `[Portfolio · ${inquiryType}] ${subject || 'New Inquiry'} — ${name}`;

  const hiddenSubject = document.getElementById('hiddenSubject');
  if (hiddenSubject) hiddenSubject.value = formattedSubject;

  // When running locally from file:/// protocol, browsers block AJAX fetch due to local CORS restrictions.
  // Allow native HTML form POST to proceed directly to FormSubmit!
  if (window.location.protocol === 'file:') {
    if (btnText) btnText.style.display = 'none';
    if (btnLoading) btnLoading.style.display = 'inline-flex';
    // Let standard HTML form submit proceed to https://formsubmit.co/gauravbhatt0401@gmail.com
    return true;
  }

  // When hosted on Vercel, Netlify, GitHub Pages, or localhost, use seamless background AJAX
  e.preventDefault();

  if (submitBtn) submitBtn.disabled = true;
  if (btnText) btnText.style.display = 'none';
  if (btnLoading) btnLoading.style.display = 'inline-flex';
  if (feedback) feedback.classList.add('hidden');

  try {
    const formData = new FormData(form);
    formData.set('_subject', formattedSubject);

    const response = await fetch('https://formsubmit.co/ajax/gauravbhatt0401@gmail.com', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });

    const result = await response.json();

    if (response.ok && (result.success === 'true' || result.success === true)) {
      form.reset();
      if (feedback) {
        feedback.className = 'form-feedback success';
        feedback.innerHTML = `
          <strong><i class="fa-solid fa-circle-check"></i> Message Sent Successfully!</strong><br />
          Thank you, ${name}. Your message has been sent directly to Gaurav's inbox (<code>gauravbhatt0401@gmail.com</code>). You will receive a response shortly.
        `;
        feedback.classList.remove('hidden');
      }
      showToast('Message sent directly to Gaurav!');
    } else {
      throw new Error(result.message || 'Form submission failed');
    }
  } catch (error) {
    console.warn('AJAX fetch prevented, submitting via standard POST:', error);
    // Standard POST fallback directly to FormSubmit
    form.submit();
  } finally {
    if (submitBtn) submitBtn.disabled = false;
    if (btnText) btnText.style.display = 'inline-flex';
    if (btnLoading) btnLoading.style.display = 'none';
  }
}

// Expose functions globally for inline HTML event handlers
window.switchBIPage = switchBIPage;
window.updateBIDashboard = updateBIDashboard;
window.resetBIFilters = resetBIFilters;
window.showCodeTab = showCodeTab;
window.copyContact = copyContact;
window.handleFormSubmit = handleFormSubmit;
