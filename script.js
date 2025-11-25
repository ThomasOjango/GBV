const reportForm = document.getElementById('report-form');
const reportSummary = document.querySelector('.report-summary');
const copyBtn = document.getElementById('copy-report');
const downloadBtn = document.getElementById('download-report');

const supportFilter = document.getElementById('support-filter');
const supportList = document.getElementById('support-list');
const servicesToggle = document.getElementById('services-toggle');
const servicesDetail = document.getElementById('services-detail');

const evidenceInput = document.getElementById('evidence-input');
const evidenceGallery = document.getElementById('evidence-gallery');
const clearEvidenceBtn = document.getElementById('clear-evidence');

const planForm = document.getElementById('plan-form');
const planContent = document.getElementById('plan-content');
const clearPlanBtn = document.getElementById('clear-plan');

const panicBtn = document.getElementById('panic-btn');
const educationAccordion = document.getElementById('education-accordion');

const REPORT_KEY = 'vivasafe_report';
const PLAN_KEY = 'vivasafe_plan';
const EVIDENCE_KEY = 'vivasafe_evidence';
const VOLUNTEER_KEY = 'vivasafe_volunteer';

const volunteerForm = document.getElementById('volunteer-form');
const volunteerConfirmation = document.getElementById('volunteer-confirmation');
const volunteerSummary = document.getElementById('volunteer-summary');
const clearVolunteerBtn = document.getElementById('clear-volunteer');

const supportDirectory = [
  {
    name: 'Women Justice Center',
    focus: 'legal',
    description: 'Legal clinics, court accompaniment, and case filing support.',
    contact: 'Call 0700 123 456',
    link: 'https://example.org/legal-aid',
    services: ['Protection orders', 'Police liaison', 'Paralegal support'],
  },
  {
    name: ' Umoja Safe House',
    focus: 'shelter',
    description: 'Short-term safe housing with on-site counselors.',
    contact: 'WhatsApp 0700 555 222',
    link: 'https://example.org/shelter',
    services: ['Secure transport', 'Child-friendly spaces', 'Medical care'],
  },
  {
    name: 'Resilience Therapy Collective',
    focus: 'therapy',
    description: 'Trauma-informed therapists offering sliding-scale sessions.',
    contact: 'Call 0711 987 654',
    link: 'https://example.org/therapy',
    services: ['Group circles', '1:1 counseling', 'Virtual check-ins'],
  },
  {
    name: 'Rise Economic Hub',
    focus: 'economic',
    description: 'Skills mentorship, micro-grants, and job placement.',
    contact: 'Email hello@risehub.org',
    link: 'https://example.org/economic',
    services: ['Business coaching', 'Savings groups', 'Childcare stipends'],
  },
];

const educationTopics = [
  {
    title: 'What is gender-based violence?',
    body: 'GBV includes any harmful act perpetrated against a person’s will based on gender. It can be physical, sexual, emotional, psychological, or economic.',
  },
  {
    title: 'Documenting evidence safely',
    body: 'Store copies of threatening messages, medical records, photos of injuries, and witness statements in a secure cloud or trusted device.',
  },
  {
    title: 'Your legal rights',
    body: 'You have the right to free emergency medical care, to file a police statement, and to request protective orders without paying fees.',
  },
  {
    title: 'Helping a friend experiencing GBV',
    body: 'Believe them, keep information confidential, and help create a safety plan rather than confronting the abuser directly.',
  },
];

const formatReport = (data) => {
  return [
    `Incident Date: ${data.date || 'Not provided'}`,
    `Location: ${data.location || 'Not provided'}`,
    `Type of abuse: ${data.abuseType || 'Not provided'}`,
    `Safety status: ${data.safety || 'Not provided'}`,
    `Preferred authority: ${data.authority || 'Not provided'}`,
    '',
    'Description:',
    data.description || 'No description added.',
  ].join('\n');
};

const renderReportSummary = (data) => {
  if (!data) {
    reportSummary.innerHTML = `
      <p class="eyebrow">Report summary</p>
      <h4>Nothing recorded yet</h4>
      <p>Fill in the form to create a case dossier you can export.</p>
    `;
    return;
  }

  reportSummary.innerHTML = `
    <p class="eyebrow">Report summary</p>
    <h4>Draft case dossier</h4>
    <p><strong>Incident date:</strong> ${data.date}</p>
    <p><strong>Location:</strong> ${data.location}</p>
    <p><strong>Type:</strong> ${data.abuseType}</p>
    <p><strong>Safety status:</strong> ${data.safety}</p>
    <p><strong>Authority:</strong> ${data.authority}</p>
    <p><strong>Description:</strong></p>
    <p>${data.description || 'No description added.'}</p>
  `;
};

const handleReportSubmit = (event) => {
  event.preventDefault();
  const formData = Object.fromEntries(new FormData(reportForm).entries());
  localStorage.setItem(REPORT_KEY, JSON.stringify(formData));
  renderReportSummary(formData);
};

const copyReport = () => {
  const saved = localStorage.getItem(REPORT_KEY);
  if (!saved) {
    alert('No report to copy yet.');
    return;
  }
  navigator.clipboard
    .writeText(formatReport(JSON.parse(saved)))
    .then(() => alert('Report summary copied. Paste into an email or chat.'))
    .catch(() => alert('Unable to copy. Please try manually.'));
};

const downloadReport = () => {
  const saved = localStorage.getItem(REPORT_KEY);
  if (!saved) {
    alert('No report to download yet.');
    return;
  }
  const blob = new Blob([formatReport(JSON.parse(saved))], {
    type: 'text/plain',
  });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'vivasafe-report.txt';
  link.click();
  URL.revokeObjectURL(link.href);
};

const renderSupportCards = (filter) => {
  supportList.innerHTML = '';
  const filtered =
    filter === 'all'
      ? supportDirectory
      : supportDirectory.filter((org) => org.focus === filter);

  filtered.forEach((org) => {
    const card = document.createElement('article');
    card.className = 'card support-card';
    card.innerHTML = `
      <p class="eyebrow">${org.focus}</p>
      <h4>${org.name}</h4>
      <p>${org.description}</p>
      <ul>${org.services.map((srv) => `<li>${srv}</li>`).join('')}</ul>
      <p><strong>${org.contact}</strong></p>
      <a class="button button-ghost" href="${org.link}" target="_blank" rel="noopener">Visit partner</a>
    `;
    supportList.appendChild(card);
  });
};

const renderEducation = () => {
  educationAccordion.innerHTML = '';
  educationTopics.forEach((topic, index) => {
    const item = document.createElement('div');
    const buttonId = `accordion-btn-${index}`;
    const panelId = `accordion-panel-${index}`;
    item.innerHTML = `
      <button aria-expanded="false" aria-controls="${panelId}" id="${buttonId}">
        <span>${topic.title}</span>
        <span>+</span>
      </button>
      <div id="${panelId}" role="region" aria-labelledby="${buttonId}" hidden>
        <div class="accordion-content">
          <p>${topic.body}</p>
        </div>
      </div>
    `;
    const btn = item.querySelector('button');
    const panel = item.querySelector(`[role="region"]`);
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.querySelector('span:last-child').textContent = expanded ? '+' : '−';
      panel.hidden = expanded;
    });
    educationAccordion.appendChild(item);
  });
};

const renderPlan = () => {
  const saved = localStorage.getItem(PLAN_KEY);
  if (!saved) {
    planContent.innerHTML = '<p>No plan saved yet.</p>';
    return;
  }
  const { contact, codeword, location, note } = JSON.parse(saved);
  planContent.innerHTML = `
    <p><strong>Trusted person:</strong> ${contact}</p>
    <p><strong>Safe word:</strong> ${codeword}</p>
    <p><strong>Safe location:</strong> ${location}</p>
    <p><strong>Notes:</strong> ${note || '—'}</p>
  `;
};

const handlePlanSubmit = (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(planForm).entries());
  localStorage.setItem(PLAN_KEY, JSON.stringify(data));
  renderPlan();
};

const clearPlan = () => {
  localStorage.removeItem(PLAN_KEY);
  renderPlan();
};

const renderEvidence = () => {
  if (!evidenceGallery) return;
  const saved = localStorage.getItem(EVIDENCE_KEY);
  if (!saved || !JSON.parse(saved).length) {
    evidenceGallery.innerHTML = '<p>No evidence added yet.</p>';
    return;
  }
  const items = JSON.parse(saved);
  evidenceGallery.innerHTML = '';
  items.forEach((item) => {
    const figure = document.createElement('figure');
    figure.innerHTML = `
      <img src="${item.dataUrl}" alt="${item.name}" />
      <figcaption>${item.name}<br/><span>${new Date(item.addedAt).toLocaleString()}</span></figcaption>
    `;
    evidenceGallery.appendChild(figure);
  });
};

const handleEvidenceChange = (event) => {
  if (!evidenceInput) return;
  const files = Array.from(event.target.files);
  if (!files.length) return;

  const existing = JSON.parse(localStorage.getItem(EVIDENCE_KEY) || '[]');
  const remainingSlots = Math.max(0, 6 - existing.length);
  if (!remainingSlots) {
    alert('Maximum of 6 evidence files reached. Remove some before adding more.');
    evidenceInput.value = '';
    return;
  }

  const selected = files.slice(0, remainingSlots);
  Promise.all(
    selected.map(
      (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve({
              name: file.name,
              dataUrl: reader.result,
              addedAt: new Date().toISOString(),
            });
          reader.onerror = reject;
          reader.readAsDataURL(file);
        }),
    ),
  )
    .then((items) => {
      const updated = [...existing, ...items];
      localStorage.setItem(EVIDENCE_KEY, JSON.stringify(updated));
      renderEvidence();
      evidenceInput.value = '';
    })
    .catch(() => {
      alert('Unable to read one of the files. Please try again.');
    });
};

const clearEvidence = () => {
  if (!evidenceGallery) return;
  localStorage.removeItem(EVIDENCE_KEY);
  renderEvidence();
};

const renderVolunteerSummary = (data) => {
  if (!data) {
    volunteerConfirmation.classList.remove('show');
    return;
  }

  const interestLabels = {
    outreach: 'Community outreach',
    counseling: 'Counseling support',
    legal: 'Legal aid',
    fundraising: 'Fundraising',
    digital: 'Digital advocacy',
    shelter: 'Shelter support',
    other: 'Other',
  };

  const availabilityLabels = {
    weekends: 'Weekends only',
    weekdays: 'Weekdays only',
    flexible: 'Flexible schedule',
    evenings: 'Evenings',
  };

  volunteerSummary.innerHTML = `
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Location:</strong> ${data.location}</p>
    <p><strong>Interest:</strong> ${interestLabels[data.interest] || data.interest}</p>
    <p><strong>Availability:</strong> ${availabilityLabels[data.availability] || data.availability}</p>
    ${data.motivation ? `<p><strong>Motivation:</strong> ${data.motivation}</p>` : ''}
  `;
  volunteerConfirmation.classList.add('show');
  volunteerForm.reset();
  window.scrollTo({ top: volunteerForm.offsetTop - 100, behavior: 'smooth' });
};

const handleVolunteerSubmit = (event) => {
  event.preventDefault();
  const formData = Object.fromEntries(new FormData(volunteerForm).entries());
  localStorage.setItem(VOLUNTEER_KEY, JSON.stringify(formData));
  renderVolunteerSummary(formData);
};

const clearVolunteer = () => {
  localStorage.removeItem(VOLUNTEER_KEY);
  volunteerConfirmation.classList.remove('show');
  volunteerForm.reset();
};

const quickExit = () => {
  window.location.replace('https://www.google.com');
};

const hydrateForms = () => {
  const savedReport = localStorage.getItem(REPORT_KEY);
  if (savedReport) {
    const data = JSON.parse(savedReport);
    Object.entries(data).forEach(([key, value]) => {
      if (reportForm.elements[key]) {
        reportForm.elements[key].value = value;
      }
    });
    renderReportSummary(data);
  }

  const savedPlan = localStorage.getItem(PLAN_KEY);
  if (savedPlan) {
    const data = JSON.parse(savedPlan);
    Object.entries(data).forEach(([key, value]) => {
      if (planForm.elements[key]) {
        planForm.elements[key].value = value;
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  renderSupportCards('all');
  renderEducation();
  renderPlan();
  hydrateForms();
  renderEvidence();

  reportForm.addEventListener('submit', handleReportSubmit);
  copyBtn.addEventListener('click', copyReport);
  downloadBtn.addEventListener('click', downloadReport);

  supportFilter.addEventListener('change', (event) =>
    renderSupportCards(event.target.value),
  );

  planForm.addEventListener('submit', handlePlanSubmit);
  clearPlanBtn.addEventListener('click', clearPlan);

  panicBtn.addEventListener('click', quickExit);
  if (servicesToggle && servicesDetail) {
    servicesToggle.addEventListener('click', () => {
      const isHidden = servicesDetail.hasAttribute('hidden');
      if (isHidden) {
        servicesDetail.removeAttribute('hidden');
        servicesToggle.textContent = 'Hide services breakdown';
      } else {
        servicesDetail.setAttribute('hidden', '');
        servicesToggle.textContent = 'View services breakdown';
      }
    });
  }
  if (evidenceInput && clearEvidenceBtn) {
    evidenceInput.addEventListener('change', handleEvidenceChange);
    clearEvidenceBtn.addEventListener('click', clearEvidence);
  }

  if (volunteerForm && volunteerConfirmation && clearVolunteerBtn) {
    volunteerForm.addEventListener('submit', handleVolunteerSubmit);
    clearVolunteerBtn.addEventListener('click', clearVolunteer);

    const savedVolunteer = localStorage.getItem(VOLUNTEER_KEY);
    if (savedVolunteer) {
      const data = JSON.parse(savedVolunteer);
      Object.entries(data).forEach(([key, value]) => {
        if (volunteerForm.elements[key]) {
          volunteerForm.elements[key].value = value;
        }
      });
      renderVolunteerSummary(data);
    }
  }
});

