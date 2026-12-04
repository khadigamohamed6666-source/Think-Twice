// =====================================
// THINK TWICE - MAIN JAVASCRIPT
// =====================================

// 1. SIDEBAR NAVIGATION
const navLinks = document.querySelectorAll(
  '.sidebar a[href^="#"], aside a[href^="#"], nav a[href^="#"]'
);

function setActiveLink(selectedLink) {
  navLinks.forEach(link => {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
  });

  if (selectedLink) {
    selectedLink.classList.add('active');
    selectedLink.setAttribute('aria-current', 'page');
  }
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    setActiveLink(link);
  });
});

// Set the correct active link when the website opens
function updateActiveLink() {
  const currentHash = window.location.hash || '#home';
  const matchingLink = [...navLinks].find(
    link => link.getAttribute('href') === currentHash
  );

  setActiveLink(matchingLink || navLinks[0]);
}

window.addEventListener('hashchange', updateActiveLink);
updateActiveLink();


// 2. INVESTIGATION SYSTEM
const checkButton = document.getElementById('checkButton');
const newsInput = document.getElementById('newsInput');
const sourceInput = document.getElementById('sourceInput');
const dateInput = document.getElementById('dateInput');
const resultBox = document.getElementById('result');

function updateNodeStates(statuses) {
  const nodes = document.querySelectorAll('.verification-node');

  nodes.forEach((node, index) => {
    const state = node.querySelector('.node-state');

    if (state && statuses[index]) {
      state.textContent = statuses[index];
    }
  });
}

function addReport(claim, source, date) {
  const reportsSection = document.getElementById('reports');

  if (!reportsSection) return;

  const emptyState = reportsSection.querySelector('.empty-state');
  if (emptyState) emptyState.remove();

  let reportsList = document.getElementById('reportsList');

  if (!reportsList) {
    reportsList = document.createElement('div');
    reportsList.id = 'reportsList';
    reportsList.className = 'reports-list';
    reportsSection.appendChild(reportsList);
  }

  const report = document.createElement('article');
  report.className = 'report-card';

  const title = document.createElement('h3');
  title.textContent = 'Investigation Report';

  const claimText = document.createElement('p');
  claimText.textContent = claim;

  const details = document.createElement('p');
  details.textContent =
    `Source: ${source || 'Not provided'} | Date: ${date || 'Not provided'}`;

  const status = document.createElement('span');
  status.textContent = 'Preliminary Review';

  report.append(title, claimText, details, status);
  reportsList.prepend(report);
}


// 3. START INVESTIGATION BUTTON
if (checkButton) {
  checkButton.addEventListener('click', () => {
    const claim = newsInput.value.trim();
    const source = sourceInput ? sourceInput.value.trim() : '';
    const date = dateInput ? dateInput.value : '';

    if (!claim) {
      resultBox.textContent = 'Please enter a news claim before starting.';
      newsInput.focus();
      return;
    }

    // Check whether the entered URL has a valid format
    let validSource = false;

    if (source) {
      try {
        const url = new URL(source);
        validSource = url.protocol === 'https:' || url.protocol === 'http:';
      } catch {
        validSource = false;
      }
    }

    const statuses = [
      source
        ? (validSource ? 'URL PROVIDED' : 'INVALID URL FORMAT')
        : 'SOURCE NOT PROVIDED',

      date ? 'DATE PROVIDED' : 'DATE NOT PROVIDED',

      'NEEDS EVIDENCE',

      'NOT COMPARED'
    ];

    updateNodeStates(statuses);

    resultBox.textContent =
      'Investigation started. Your claim has been recorded. ' +
      'The source and date details have been checked for presence and format. ' +
      'Evidence analysis and independent source comparison still need to be completed. ' +
      'This is not a final true-or-false verdict.';

    addReport(claim, source, date);
  });
}