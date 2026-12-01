/**
 * Bolivia Fitness Oficial - Asesor Fitness Express
 * Módulo interactivo de 3 pasos con barra de progreso y recomendación de Combos Oficiales
 */

class FitnessAdvisor {
  constructor() {
    this.currentStep = 1;
    this.answers = {
      goal: null,
      level: null,
      stimulants: null
    };

    this.init();
  }

  init() {
    this.bindEvents();
    this.updateUI();
  }

  bindEvents() {
    // Option clicks
    document.querySelectorAll('.quiz-option-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const option = card.closest('.quiz-option-card');
        const step = parseInt(option.dataset.step);
        const value = option.dataset.value;

        // Deselect siblings
        option.parentElement.querySelectorAll('.quiz-option-card').forEach(c => c.classList.remove('selected'));
        option.classList.add('selected');

        if (step === 1) this.answers.goal = value;
        if (step === 2) this.answers.level = value;
        if (step === 3) this.answers.stimulants = value;

        // Auto advance after slight delay for tactile feedback
        setTimeout(() => {
          if (this.currentStep < 3) {
            this.goToStep(this.currentStep + 1);
          } else {
            this.calculateAndShowResult();
          }
        }, 220);
      });
    });

    // Reset button
    const resetBtn = document.getElementById('quizResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.reset());
    }

    // Add recommended pack to cart
    const addPackBtn = document.getElementById('quizAddPackBtn');
    if (addPackBtn) {
      addPackBtn.addEventListener('click', () => {
        if (this.recommendedPackId) {
          store.addItem(this.recommendedPackId, 1);
        }
      });
    }
  }

  goToStep(stepNumber) {
    this.currentStep = stepNumber;
    this.updateUI();
  }

  updateUI() {
    // Update progress bar
    const progressFill = document.getElementById('quizProgressFill');
    const stepLabel = document.getElementById('quizStepLabel');
    const percentLabel = document.getElementById('quizPercentLabel');

    const percent = Math.round((this.currentStep / 3) * 100);
    if (progressFill) progressFill.style.width = `${percent}%`;
    if (stepLabel) stepLabel.textContent = `PASO ${this.currentStep} DE 3`;
    if (percentLabel) percentLabel.textContent = `${percent}%`;

    // Toggle panels
    document.querySelectorAll('.quiz-step-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    const activePanel = document.getElementById(`quizStep${this.currentStep}`);
    if (activePanel) {
      activePanel.classList.add('active');
    }

    const resultBox = document.getElementById('quizResultBox');
    if (resultBox) {
      resultBox.style.display = 'none';
    }
  }

  calculateAndShowResult() {
    let packId = 'combo-volumen-fuerza';
    let rationale = '';

    const { goal, stimulants, level } = this.answers;

    if (goal === 'hipertrofia') {
      packId = 'combo-volumen-fuerza';
      rationale = 'Para tu meta de ganar masa muscular magra y aumentar fuerza bruta, la combinación de 25g de CFM Whey Protein + 5g de Creatina Creapure® optimiza al 100% la síntesis de proteína y recarga de ATP.';
    } else if (goal === 'definicion') {
      packId = 'combo-definicion-corte';
      rationale = 'Para quemar grasa y preservar masa muscular en déficit calórico, Iso Hydro Zero (0% carbs/grasa) combinada con el termogénico Ripper Pro eleva tu gasto calórico basal y elimina retención de líquidos.';
    } else if (goal === 'rendimiento') {
      if (stimulants === 'baja') {
        packId = 'preworkout-pump-nocaff';
        rationale = 'Debido a tu horario nocturno o sensibilidad a la cafeína, te recomendamos NitroPump Zero Caffeine (8,000mg Citrulina) para bombeo extremo y congestión sin afectar tus ciclos de sueño REM.';
      } else {
        packId = 'combo-rendimiento-energia';
        rationale = 'Para elevar tu potencia y enfoque mental al nivel de atletas pro, el Pre-Entreno NitroX (350mg cafeína + 6g Citrulina) + Creatina Micronizada te dará energía implacable de principio a fin.';
      }
    } else if (goal === 'recuperacion') {
      if (level === 'avanzado') {
        packId = 'combo-embajador-bf';
        rationale = 'Para atletas de alta exigencia diaria, el Pack Embajador cubre tanto nutrición previa, post-entrenamiento como indumentaria técnica transpirable para rendir los 7 días de la semana.';
      } else {
        packId = 'whey-protein-gold';
        rationale = '100% Pure Whey Protein 5 lbs te garantiza 72 servicios con 5.5g de BCAAs y glutamina para reparar microdesgarros musculares y despertar renovado cada día.';
      }
    }

    this.recommendedPackId = packId;
    this.renderResult(packId, rationale);
  }

  renderResult(productId, rationale) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    // Hide steps
    document.querySelectorAll('.quiz-step-panel').forEach(p => p.classList.remove('active'));

    const resultBox = document.getElementById('quizResultBox');
    const resultImg = document.getElementById('quizResultImg');
    const resultTitle = document.getElementById('quizResultTitle');
    const resultSub = document.getElementById('quizResultSub');
    const resultPrice = document.getElementById('quizResultPrice');
    const resultRationale = document.getElementById('quizResultRationale');
    const resultBadge = document.getElementById('quizResultBadge');

    if (resultImg) resultImg.src = getProductImgPath(product.image);
    if (resultTitle) resultTitle.textContent = product.name;
    if (resultSub) resultSub.textContent = product.subtitle || '';
    if (resultPrice) resultPrice.textContent = `Bs. ${product.price}`;
    if (resultRationale) resultRationale.textContent = rationale;
    if (resultBadge) resultBadge.textContent = product.badge || 'RECOMENDACIÓN PERSONALIZADA';

    if (resultBox) {
      resultBox.style.display = 'block';
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  reset() {
    this.currentStep = 1;
    this.answers = { goal: null, level: null, stimulants: null };
    document.querySelectorAll('.quiz-option-card').forEach(c => c.classList.remove('selected'));
    this.updateUI();
  }
}
