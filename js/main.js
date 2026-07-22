// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Booking flow (booking.html only)
const bookingShell = document.querySelector('.booking-shell');
if (bookingShell) {
  let currentStep = 1;
  const totalSteps = 3; // step 4 is confirmation, reached via submit
  const state = { service: null, time: null, date: null, name: '', email: '', note: '' };

  const panels = document.querySelectorAll('.booking-panel');
  const fills = [document.getElementById('fill1'), document.getElementById('fill2'), document.getElementById('fill3')];
  const backBtn = document.getElementById('backBtn');
  const nextBtn = document.getElementById('nextBtn');
  const bookingNav = document.getElementById('bookingNav');

  function updateProgress() {
    fills.forEach((f, i) => {
      f.style.width = (i < currentStep) ? '100%' : '0%';
    });
  }

  function showStep(step) {
    panels.forEach(p => p.classList.toggle('active', Number(p.dataset.panel) === step));
    updateProgress();
    backBtn.disabled = step === 1;
    nextBtn.textContent = step === totalSteps ? 'Request Call' : 'Continue';
    bookingNav.style.display = step > totalSteps ? 'none' : 'flex';
  }

  document.querySelectorAll('#serviceOptions .option-card').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#serviceOptions .option-card').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.service = btn.dataset.value;
    });
  });

  document.querySelectorAll('#slotGrid .slot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#slotGrid .slot-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.time = btn.dataset.value;
    });
  });

  function validateStep(step) {
    if (step === 1 && !state.service) {
      alert('Pick one option to continue.');
      return false;
    }
    if (step === 2) {
      const dateVal = document.getElementById('dateInput').value;
      if (!dateVal || !state.time) {
        alert('Choose a day and a time slot to continue.');
        return false;
      }
      state.date = dateVal;
    }
    if (step === 3) {
      const name = document.getElementById('nameInput').value.trim();
      const email = document.getElementById('emailInput').value.trim();
      if (!name || !email) {
        alert('Name and email are required.');
        return false;
      }
      state.name = name;
      state.email = email;
      state.note = document.getElementById('noteInput').value.trim();
    }
    return true;
  }

  function renderSummary() {
    const dateObj = state.date ? new Date(state.date + 'T00:00:00') : null;
    const dateStr = dateObj ? dateObj.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' }) : '—';
    document.getElementById('summaryBox').innerHTML = `
      <div><span>Topic</span><span>${state.service}</span></div>
      <div><span>Date</span><span>${dateStr}</span></div>
      <div><span>Time</span><span>${state.time} PT</span></div>
      <div><span>Name</span><span>${state.name}</span></div>
      <div><span>Email</span><span>${state.email}</span></div>
    `;
  }

  nextBtn.addEventListener('click', () => {
    if (!validateStep(currentStep)) return;
    if (currentStep < totalSteps) {
      currentStep++;
      showStep(currentStep);
    } else {
      renderSummary();
      currentStep = 4;
      showStep(4);
    }
  });

  backBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      showStep(currentStep);
    }
  });

  showStep(1);
}
