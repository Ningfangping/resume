const timelineButtons = Array.from(document.querySelectorAll('[data-timeline]'));
const timelinePanels = Array.from(document.querySelectorAll('[data-timeline-panel]'));
const previousButton = document.querySelector('#previous');
const nextButton = document.querySelector('#next');
const counter = document.querySelector('#panel-counter');
let selectedIndex = 0;

function selectTimeline(index, moveFocus = false) {
  selectedIndex = Math.max(0, Math.min(index, timelineButtons.length - 1));
  const selected = timelineButtons[selectedIndex].dataset.timeline;

  timelineButtons.forEach((button, buttonIndex) => {
    const active = buttonIndex === selectedIndex;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  timelinePanels.forEach((panel) => {
    panel.hidden = panel.dataset.timelinePanel !== selected;
  });

  previousButton.disabled = selectedIndex === 0;
  nextButton.disabled = selectedIndex === timelineButtons.length - 1;
  counter.textContent = `${String(selectedIndex + 1).padStart(2, '0')} / ${String(timelineButtons.length).padStart(2, '0')}`;
  if (moveFocus) timelineButtons[selectedIndex].focus();
}

timelineButtons.forEach((button, index) => {
  button.addEventListener('click', () => selectTimeline(index));
  button.addEventListener('keydown', (event) => {
    const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    selectTimeline(index + direction, true);
  });
});

previousButton.addEventListener('click', () => selectTimeline(selectedIndex - 1));
nextButton.addEventListener('click', () => selectTimeline(selectedIndex + 1));
selectTimeline(0);

const caseButtons = Array.from(document.querySelectorAll('[data-case]'));
const casePanels = Array.from(document.querySelectorAll('[data-case-panel]'));

function selectCase(index, moveFocus = false) {
  const selectedIndex = Math.max(0, Math.min(index, caseButtons.length - 1));
  const selected = caseButtons[selectedIndex].dataset.case;
  caseButtons.forEach((button, buttonIndex) => {
    const active = buttonIndex === selectedIndex;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  casePanels.forEach((panel) => {
    panel.hidden = panel.dataset.casePanel !== selected;
  });
  if (moveFocus) caseButtons[selectedIndex].focus();
}

caseButtons.forEach((button, index) => {
  button.addEventListener('click', () => selectCase(index));
  button.addEventListener('keydown', (event) => {
    const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    selectCase(index + direction, true);
  });
});

const keepMetricButtons = Array.from(document.querySelectorAll('[data-keep-metric]'));
const keepMetricPanels = Array.from(document.querySelectorAll('[data-keep-metric-panel]'));

function selectKeepMetric(index, moveFocus = false) {
  const selectedIndex = Math.max(0, Math.min(index, keepMetricButtons.length - 1));
  const selected = keepMetricButtons[selectedIndex].dataset.keepMetric;
  keepMetricButtons.forEach((button, buttonIndex) => {
    const active = buttonIndex === selectedIndex;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  keepMetricPanels.forEach((panel) => {
    panel.hidden = panel.dataset.keepMetricPanel !== selected;
  });
  if (moveFocus) keepMetricButtons[selectedIndex].focus();
}

keepMetricButtons.forEach((button, index) => {
  button.addEventListener('click', () => selectKeepMetric(index));
  button.addEventListener('keydown', (event) => {
    const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    selectKeepMetric(index + direction, true);
  });
});

const keepGallery = document.querySelector('#keep-gallery');
const keepGalleryOpen = document.querySelector('#keep-gallery-open');
const keepGalleryClose = document.querySelector('#keep-gallery-close');
const keepGalleryButtons = Array.from(document.querySelectorAll('[data-keep-course]'));
const keepGalleryImage = document.querySelector('#keep-gallery-image');
const keepGalleryCaption = document.querySelector('#keep-gallery-caption');
const keepGalleryCounter = document.querySelector('#keep-gallery-counter');
const keepGalleryStage = document.querySelector('.keep-gallery-stage');

function selectKeepCourse(index, moveFocus = false) {
  const selectedIndex = Math.max(0, Math.min(index, keepGalleryButtons.length - 1));
  const selected = keepGalleryButtons[selectedIndex];
  keepGalleryButtons.forEach((button, buttonIndex) => {
    const active = buttonIndex === selectedIndex;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  keepGalleryImage.src = selected.dataset.keepCourse;
  keepGalleryImage.alt = `${selected.dataset.keepCourseTitle}的 Keep 课程页面截图`;
  keepGalleryCaption.textContent = selected.dataset.keepCourseTitle;
  keepGalleryCounter.textContent = `${String(selectedIndex + 1).padStart(2, '0')} / ${String(keepGalleryButtons.length).padStart(2, '0')}`;
  keepGalleryStage.scrollTop = 0;
  if (moveFocus) selected.focus();
}

keepGalleryOpen.addEventListener('click', () => {
  keepGallery.showModal();
  keepGalleryClose.focus();
});
keepGalleryClose.addEventListener('click', () => keepGallery.close());
keepGallery.addEventListener('close', () => keepGalleryOpen.focus());

const profileDialog = document.querySelector('#profile-dialog');
const profileOpen = document.querySelector('#profile-open');
const profileClose = document.querySelector('#profile-close');
const profileBody = document.querySelector('.profile-body');
const profileNav = document.querySelector('.profile-nav');
const profileJumps = Array.from(profileNav.querySelectorAll('[data-profile-jump]'));

profileOpen.addEventListener('click', () => {
  profileDialog.showModal();
  profileBody.scrollTop = 0;
  profileNav.scrollLeft = 0;
  profileClose.focus();
});
profileClose.addEventListener('click', () => profileDialog.close());
profileDialog.addEventListener('close', () => profileOpen.focus());
profileJumps.forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.profileJump);
    profileBody.scrollTop += target.getBoundingClientRect().top - profileBody.getBoundingClientRect().top;
  });
});

keepGalleryButtons.forEach((button, index) => {
  button.addEventListener('click', () => selectKeepCourse(index));
  button.addEventListener('keydown', (event) => {
    const direction = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    selectKeepCourse(index + direction, true);
  });
});
