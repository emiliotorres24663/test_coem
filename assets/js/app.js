/* COEM — Sidebar & UI interactions */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Nav expand/collapse ── */
  document.querySelectorAll('.nav-parent').forEach(item => {
    item.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      item.classList.toggle('open');
      const sub = item.nextElementSibling;
      if (sub && sub.classList.contains('nav-sub')) {
        sub.classList.toggle('open');
      }
    });
  });

  /* ── Role selector ── */
  const roleSelector = document.getElementById('role-selector');
  if (roleSelector) {
    roleSelector.addEventListener('change', () => {
      const role = roleSelector.value;
      const roleLinks = {
        administrativo: '../index.html',
        medico_consultante: '../index.html',
        medico_cirujano: '../index.html',
        medico_banco: '../index.html',
        directivo: '../pages/directivo_dashboard.html',
        monitor: '../pages/monitor_quirofanos_panel.html',
      };
      if (roleLinks[role]) {
        window.location.href = roleLinks[role];
      }
    });
  }

  /* ── Mock modal trigger ── */
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.modal;
      const modal = document.getElementById(id);
      if (modal) modal.style.display = 'flex';
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-overlay').style.display = 'none';
    });
  });

  /* ── Highlight active nav ── */
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item[href]').forEach(link => {
    if (link.getAttribute('href') && link.getAttribute('href').includes(path)) {
      link.classList.add('active');
      const parent = link.closest('.nav-sub');
      if (parent) {
        parent.classList.add('open');
        parent.previousElementSibling?.classList.add('open');
      }
    }
  });

});
