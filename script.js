const screens = document.querySelectorAll('.screen');
const navigationButtons = document.querySelectorAll('[data-go]');
const monthlyButton = document.getElementById('monthly');
const yearlyButton = document.getElementById('yearly');
const priceElements = document.querySelectorAll('.price');
const periodElements = document.querySelectorAll('.period');
const loginForm = document.getElementById('login-form');
const formMessage = document.getElementById('form-message');
const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('password-toggle');
const profileName = document.getElementById('profile-name');
const profileAvatar = document.getElementById('profile-avatar');
const logoutButton = document.getElementById('logout-button');
const loginSignoutButton = document.getElementById('login-signout-button');
const confirmationForm = document.getElementById('confirmation-form');
const confirmationMessage = document.getElementById('confirmation-message');
const confirmationSuccess = document.getElementById('confirmation-success');
const confirmedName = document.getElementById('confirmed-name');
const confirmationPlanName = document.getElementById('confirmation-plan-name');
const confirmationPlanType = document.getElementById('confirmation-plan-type');
const confirmationPlanDescription = document.getElementById('confirmation-plan-description');
const confirmationPrice = document.getElementById('confirmation-price');
const confirmationPeriod = document.getElementById('confirmation-period');
const confirmationFeatures = document.getElementById('confirmation-features');
let selectedPlan = null;

function showScreen(screenId) {
  screens.forEach(function (screen) {
    screen.classList.toggle('is-active', screen.id === screenId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navigationButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    showScreen(button.dataset.go);
  });
});

function setBillingPeriod(period) {
  const isYearly = period === 'yearly';
  priceElements.forEach(function (price) {
    price.textContent = price.dataset[period];
  });
  periodElements.forEach(function (periodElement) {
    periodElement.textContent = isYearly ? '/ year' : '/ month';
  });
  monthlyButton.classList.toggle('active', !isYearly);
  yearlyButton.classList.toggle('active', isYearly);
  monthlyButton.setAttribute('aria-pressed', String(!isYearly));
  yearlyButton.setAttribute('aria-pressed', String(isYearly));
}

monthlyButton.addEventListener('click', function () {
  setBillingPeriod('monthly');
});

yearlyButton.addEventListener('click', function () {
  setBillingPeriod('yearly');
});

passwordToggle.addEventListener('click', function () {
  const showingPassword = passwordInput.type === 'text';
  passwordInput.type = showingPassword ? 'password' : 'text';
  passwordToggle.textContent = showingPassword ? 'Show' : 'Hide';
  passwordToggle.setAttribute('aria-label', showingPassword ? 'Show password' : 'Hide password');
});

function resetLogin() {
  loginForm.reset();
  formMessage.textContent = '';
  passwordInput.type = 'password';
  passwordToggle.textContent = 'Show';
  passwordToggle.setAttribute('aria-label', 'Show password');
}

loginForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const email = document.getElementById('email');
  const password = passwordInput;
  formMessage.textContent = '';

  if (!email.value || !email.validity.valid) {
    formMessage.textContent = 'Enter a valid email address to continue.';
    email.focus();
    return;
  }
  if (!password.value || password.value.length < 4) {
    formMessage.textContent = 'Your password must be at least 4 characters.';
    password.focus();
    return;
  }

  const name = email.value.split('@')[0].replace(/[._-]+/g, ' ');
  const displayName = name.charAt(0).toUpperCase() + name.slice(1);
  profileName.textContent = displayName;
  profileAvatar.textContent = displayName.charAt(0).toUpperCase();
  showScreen('dashboard-screen');
});

function signOut() {
  resetLogin();
  showScreen('welcome-screen');
}

logoutButton.addEventListener('click', signOut);
loginSignoutButton.addEventListener('click', signOut);

function updateConfirmationDetails() {
  confirmationPlanName.textContent = selectedPlan.name;
  confirmationPlanType.textContent = selectedPlan.name.toUpperCase() + ' LEARNING PLAN';
  confirmationPlanDescription.textContent = selectedPlan.description;
  confirmationPrice.textContent = selectedPlan.price;
  confirmationPeriod.textContent = selectedPlan.period;
  confirmationFeatures.innerHTML = '';
  selectedPlan.features.forEach(function (feature) {
    const featureItem = document.createElement('li');
    featureItem.textContent = feature;
    confirmationFeatures.appendChild(featureItem);
  });
}

document.querySelectorAll('.plan-select-button').forEach(function (button) {
  button.addEventListener('click', function () {
    const card = button.closest('.pricing-card');
    selectedPlan = {
      name: card.dataset.plan,
      description: card.dataset.description,
      price: card.querySelector('.price').textContent,
      period: card.querySelector('.period').textContent,
      features: Array.from(card.querySelectorAll('.feature-list li')).map(function (feature) {
        return feature.textContent;
      })
    };
    updateConfirmationDetails();
    confirmationForm.reset();
    confirmationMessage.textContent = '';
    confirmationSuccess.hidden = true;
    confirmationForm.hidden = false;
    showScreen('confirmation-screen');
  });
});

confirmationForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const learnerName = document.getElementById('learner-name');
  confirmationMessage.textContent = '';

  if (!learnerName.value.trim()) {
    confirmationMessage.textContent = 'Enter your name to confirm this plan.';
    learnerName.focus();
    return;
  }

  confirmedName.textContent = learnerName.value.trim().split(' ')[0];
  confirmationForm.hidden = true;
  confirmationSuccess.hidden = false;
});

setBillingPeriod('monthly');
