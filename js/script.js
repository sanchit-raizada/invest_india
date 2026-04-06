let currentPanel = null;

function toggleMega(id) {
    const panel = document.getElementById('mp-' + id);
    const btn = event.currentTarget;
    if (currentPanel && currentPanel !== panel) {
        currentPanel.classList.remove('show');
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('open'));
    }
    if (panel.classList.contains('show')) {
        panel.classList.remove('show');
        btn.classList.remove('open');
        currentPanel = null;
    } else {
        panel.classList.add('show');
        btn.classList.add('open');
        currentPanel = panel;
    }
}

document.addEventListener('click', function (e) {
    if (!e.target.closest('header') && !e.target.closest('.mega-panel')) {
        document.querySelectorAll('.mega-panel').forEach(p => p.classList.remove('show'));
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('open'));
        currentPanel = null;
    }
});

function switchTab(panel, tab) {
    const mp = document.getElementById('mp-' + panel);
    mp.querySelectorAll('.mega-tab').forEach(t => t.classList.remove('active'));
    mp.querySelectorAll('.mega-content').forEach(c => c.classList.remove('active'));
    event.currentTarget.classList.add('active');
    document.getElementById('mc-' + panel + '-' + tab).classList.add('active');
}

function toggleMob() {
    const m = document.getElementById('mobMenu');
    const ic = document.getElementById('mobIcon');
    const isOpen = m.classList.toggle('open');
    ic.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}

function toggleAcc(el) {
    el.classList.toggle('open');
    el.nextElementSibling.classList.toggle('open');
}

//Header finished =============================================================================================================================================================================





// footer code
// ==============

