// Add RTL toggle button to main.js for testing
const rtlToggleBtn = document.createElement('button');
rtlToggleBtn.id = 'rtlToggle';
rtlToggleBtn.className = 'theme-toggle';
rtlToggleBtn.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 9999;';
rtlToggleBtn.innerHTML = 'RTL';
rtlToggleBtn.setAttribute('aria-label', 'Toggle RTL');

// Add to body if not in dashboard
if (!window.location.pathname.includes('dashboard')) {
    document.body.appendChild(rtlToggleBtn);
}

// RTL Toggle functionality
if (rtlToggleBtn) {
    rtlToggleBtn.addEventListener('click', () => {
        const currentDir = document.documentElement.getAttribute('dir');
        const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
        document.documentElement.setAttribute('dir', newDir);
        rtlToggleBtn.innerHTML = newDir === 'rtl' ? 'LTR' : 'RTL';
    });
}
