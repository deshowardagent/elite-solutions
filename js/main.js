const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-links');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

const planner = document.querySelector('.planner');
if (planner) {
  const inputs = [...planner.querySelectorAll('input')];
  const result = planner.querySelector('output');
  function calculate() {
    if (!inputs.every(input => input.validity.valid)) {
      result.textContent = 'Enter hours in quarter-hour steps, with at least 0.25 hours per project. Use a whole number of projects. Values must be between 0 and 1,000,000.';
      return;
    }
    const [total, booked, perProject, requests] = inputs.map(input => input.valueAsNumber);
    const capacity = Math.max(0, Math.floor((total - booked) / perProject));
    const extra = booked + perProject * requests - total;
    const hours = Math.abs(extra).toLocaleString('en-US') + (Math.abs(extra) === 1 ? ' hour' : ' hours');
    result.textContent = 'Room for ' + capacity.toLocaleString('en-US') +
      (capacity === 1 ? ' new project. ' : ' new projects. ') +
      (extra > 0 ? 'Your plan needs ' + hours + ' more.' : hours + ' left after the requested work.');
  }
  planner.addEventListener('input', calculate);
  planner.querySelector('button').addEventListener('click', () => {
    inputs.forEach(input => { input.value = input.defaultValue; });
    calculate();
  });
  calculate();
  planner.hidden = false;
}
const copy = document.getElementById('copy');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.getElementById('copied');
    try {
      await navigator.clipboard.writeText(document.querySelector('.contact-email').textContent.trim());
      status.textContent = ' Address copied.';
    } catch {
      status.textContent = ' Copy elite@securedpockets.com manually.';
    }
  });
}
