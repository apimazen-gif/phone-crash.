document.addEventListener('DOMContentLoaded', () => {
    const actionBtn = document.querySelector('.action-btn');
    const modal = document.getElementById('password-modal');
    const closeModal = document.getElementById('close-modal');
    const submitBtn = document.getElementById('submit-pass');
    const passInput = document.getElementById('password-input');
    const blurredElements = document.querySelectorAll('.content-blur');
    const fill = document.querySelector('.progress-fill');
    const statusIcon = document.querySelector('.status-icon');

    const CORRECT_PASSWORD = "201177";

    // Open Modal
    actionBtn.addEventListener('click', () => {
        if (actionBtn.textContent === "ACCESS GRANTED") return;
        modal.style.display = 'flex';
        passInput.focus();
    });

    // Close Modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        passInput.value = '';
    });

    // Handle Password Submission
    const handleAuth = () => {
        if (passInput.value === CORRECT_PASSWORD) {
            // Correct Password
            modal.style.display = 'none';
            
            // Update Icon
            statusIcon.textContent = '🔓';

            // Remove blur
            blurredElements.forEach(el => {
                el.classList.remove('content-blur');
            });

            // Trigger visual "Unlock" animation
            actionBtn.textContent = "DECRYPTING...";
            actionBtn.style.background = "rgba(0, 255, 0, 0.2)";
            actionBtn.style.borderColor = "#00ff00";
            actionBtn.style.color = "#00ff00";
            
            fill.style.animation = "none";
            fill.style.width = "0%";
            
            setTimeout(() => {
                fill.style.transition = "width 1.5s ease-in-out";
                fill.style.width = "100%";
                fill.style.backgroundColor = "#00ff00";
                fill.style.boxShadow = "0 0 15px #00ff00";
            }, 50);

            setTimeout(() => {
                actionBtn.textContent = "ACCESS GRANTED";
            }, 1600);

        } else {
            // Wrong Password
            passInput.style.borderColor = 'red';
            passInput.classList.add('shake');
            setTimeout(() => passInput.classList.remove('shake'), 500);
            passInput.value = '';
        }
    };

    submitBtn.addEventListener('click', handleAuth);
    passInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAuth();
    });

    // Security measures: Prevent right click, copying, and common inspection shortcuts
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    
    document.addEventListener('keydown', (e) => {
        // Prevent F12
        if (e.key === 'F12') e.preventDefault();
        
        // Prevent Ctrl+C, Ctrl+U, Ctrl+S, Ctrl+Shift+I
        if (e.ctrlKey || e.metaKey) {
            if (['c', 'u', 's', 'i', 'j'].includes(e.key.toLowerCase())) {
                e.preventDefault();
                return false;
            }
        }
    });

    // Enhanced Security: Privacy Shield for Mobile and Desktop
    const privacyShield = document.getElementById('privacy-shield');

    const activateShield = () => {
        privacyShield.style.display = 'flex';
    };

    const deactivateShield = () => {
        privacyShield.style.display = 'none';
    };

    // Trigger shield when page visibility changes (common during screenshots/app switching)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            activateShield();
        } else {
            // Delay deactivation slightly to ensure it stays covered during the action
            setTimeout(deactivateShield, 500);
        }
    });

    // Trigger shield when window loses focus
    window.addEventListener('blur', activateShield);
    window.addEventListener('focus', deactivateShield);

    // Specific deterrent for PrintScreen key
    window.addEventListener('keyup', (e) => {
        if (e.key === 'PrintScreen' || e.keyCode === 44) {
            activateShield();
            navigator.clipboard.writeText('ACCESS DENIED'); // Clear clipboard if possible
            setTimeout(deactivateShield, 2000);
        }
    });

    // Block long-press (often used for context menus/saving images on mobile)
    window.oncontextmenu = function(event) {
        event.preventDefault();
        event.stopPropagation();
        return false;
    };
});