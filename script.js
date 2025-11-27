// ===================================
// CONFIGURACIÓN Y CONSTANTES
// ===================================

const CONFIG = {
    startDate: new Date('2025-12-01'),
    endDate: new Date('2025-12-24'),
    totalDays: 24,
    confettiCount: 30,
    badges: [7, 14, 21, 24],
    launchDate: new Date('2025-12-01T00:00:00') // Fecha de lanzamiento del calendario (hora local)
};

// ===================================
// CONTACT FORM MANAGER
// ===================================

class ContactFormManager {
    constructor() {
        this.form = document.getElementById('contact-form');
        // Email ofuscado (decodificado en tiempo de ejecución)
        this.encodedEmail = 'YW5tYXJjYTZAZ21haWwuY29t'; // anmarca6@gmail.com en base64
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    decodeEmail() {
        return atob(this.encodedEmail);
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const submitBtn = document.getElementById('contact-submit-btn');
        const successMsg = document.getElementById('form-success');
        const errorMsg = document.getElementById('form-error');
        
        // Obtener valores del formulario
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const message = document.getElementById('contact-message').value;
        
        // Deshabilitar botón durante el envío
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.6';
        submitBtn.querySelector('.submit-text').textContent = 'Enviando...';
        
        // Ocultar mensajes anteriores
        successMsg.style.display = 'none';
        errorMsg.style.display = 'none';
        
        try {
            // Crear FormData
            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('message', message);
            formData.append('_subject', 'Nuevo mensaje desde el CaLEOndario Granota');
            formData.append('_captcha', 'false');
            formData.append('_template', 'table');
            formData.append('_autoresponse', 'Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.');
            
            console.log('Enviando formulario a:', this.decodeEmail());
            
            // Enviar a FormSubmit (email decodificado en tiempo de ejecución)
            const response = await fetch(`https://formsubmit.co/${this.decodeEmail()}`, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            console.log('Respuesta recibida:', response.status);
            const data = await response.json();
            console.log('Datos de respuesta:', data);
            
            if (response.ok) {
                // Éxito
                successMsg.textContent = '✅ ¡Mensaje enviado con éxito!';
                successMsg.style.display = 'block';
                this.form.reset();
                
                // Ocultar mensaje después de 8 segundos
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 8000);
            } else {
                // Si hay error, verificar si es por falta de activación
                if (data.message && data.message.includes('activate')) {
                    errorMsg.textContent = '⚠️ Primera vez: Revisa tu email y confirma el enlace de activación de FormSubmit';
                } else {
                    errorMsg.textContent = '❌ Error al enviar. Inténtalo de nuevo.';
                }
                errorMsg.style.display = 'block';
                
                setTimeout(() => {
                    errorMsg.style.display = 'none';
                }, 10000);
            }
        } catch (error) {
            // Error
            console.error('Error al enviar formulario:', error);
            errorMsg.textContent = '❌ Error de conexión. Verifica tu internet e inténtalo de nuevo.';
            errorMsg.style.display = 'block';
            
            // Ocultar mensaje después de 8 segundos
            setTimeout(() => {
                errorMsg.style.display = 'none';
            }, 8000);
        } finally {
            // Rehabilitar botón
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
            submitBtn.querySelector('.submit-text').textContent = 'Enviar';
        }
    }
}

// ===================================
// COUNTDOWN MANAGER
// ===================================

class CountdownManager {
    constructor() {
        this.launchDate = CONFIG.launchDate;
        this.countdownScreen = document.getElementById('countdown-screen');
        this.calendarContent = document.getElementById('calendar-content');
        this.skipBtn = document.getElementById('countdown-skip-btn');
        this.bypassKey = 'calendar-bypass-countdown';
        
        this.init();
    }

    init() {
        // Verificar si el usuario ya ha bypass el countdown
        const hasBypassed = localStorage.getItem(this.bypassKey);
        
        if (hasBypassed || this.isLaunchDateReached()) {
            this.showCalendar();
        } else {
            this.showCountdown();
            this.startCountdown();
            // this.setupBypassButton(); // 🚨 DESHABILITADO PARA PRODUCCIÓN
        }
    }

    isLaunchDateReached() {
        const now = new Date();
        return now >= this.launchDate;
    }

    showCountdown() {
        if (this.countdownScreen) {
            this.countdownScreen.style.display = 'flex';
        }
        if (this.calendarContent) {
            this.calendarContent.style.display = 'none';
        }
    }

    showCalendar() {
        if (this.countdownScreen) {
            this.countdownScreen.style.display = 'none';
        }
        if (this.calendarContent) {
            this.calendarContent.style.display = 'block';
        }
    }

    startCountdown() {
        this.updateCountdown();
        this.countdownInterval = setInterval(() => {
            this.updateCountdown();
        }, 1000);
    }

    updateCountdown() {
        const now = new Date();
        const timeRemaining = this.launchDate - now;

        if (timeRemaining <= 0) {
            this.onCountdownComplete();
            return;
        }

        const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

        this.displayTime(days, hours, minutes, seconds);
    }

    displayTime(days, hours, minutes, seconds) {
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    onCountdownComplete() {
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }
        
        // Animación de transición
        if (this.countdownScreen) {
            this.countdownScreen.style.transition = 'opacity 1s ease-out';
            this.countdownScreen.style.opacity = '0';
            
            setTimeout(() => {
                this.showCalendar();
                ConfettiManager.createConfetti();
            }, 1000);
        }
    }

    setupBypassButton() {
        if (!this.skipBtn) return;
        
        // Verificar si ya llegó la fecha de lanzamiento
        if (this.isLaunchDateReached()) {
            // Si ya llegó el 1 de diciembre, ocultar el botón permanentemente
            this.skipBtn.style.display = 'none';
            return;
        }
        
        // Mostrar el botón antes del 1 de diciembre
        this.skipBtn.style.display = 'inline-block';
        
        // Evento click del botón
        this.skipBtn.addEventListener('click', () => {
            if (confirm('🧪 MODO DE PRUEBA\n\n¿Quieres acceder al calendario antes de tiempo?\n\nEsto es solo para desarrollo. El 1 de diciembre este botón desaparecerá automáticamente.')) {
                localStorage.setItem(this.bypassKey, 'true');
                if (this.countdownInterval) {
                    clearInterval(this.countdownInterval);
                }
                this.showCalendar();
                // Recargar para inicializar el calendario correctamente
                location.reload();
            }
        });
        
        // También permitir Ctrl+Shift+C como atajo
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'C') {
                e.preventDefault();
                this.skipBtn.click();
            }
        });
    }
}

// ===================================
// GESTIÓN DE DATOS (LocalStorage)
// ===================================

class DataManager {
    constructor() {
        this.storageKey = 'levante-advent-calendar';
        this.data = this.loadData();
    }

    loadData() {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Error loading data:', e);
            }
        }
        return this.initializeData();
    }

    initializeData() {
        const data = {
            openedDoors: [],
            badges: [],
            testMode: false
        };
        this.saveData(data);
        return data;
    }

    saveData(data = this.data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    isDoorOpened(day) {
        return this.data.openedDoors.includes(day);
    }

    openDoor(day) {
        if (!this.isDoorOpened(day)) {
            this.data.openedDoors.push(day);
            this.saveData();
        }
    }

    unlockBadge(badge) {
        if (!this.data.badges.includes(badge)) {
            this.data.badges.push(badge);
            this.saveData();
        }
    }

    isBadgeUnlocked(badge) {
        return this.data.badges.includes(badge);
    }

    setTestMode(enabled) {
        this.data.testMode = enabled;
        this.saveData();
    }

    isTestMode() {
        return this.data.testMode;
    }

    getProgress() {
        return this.data.openedDoors.length;
    }
}

// ===================================
// GESTIÓN DE FECHAS
// ===================================

class DateManager {
    static getCurrentDay() {
        const today = new Date();
        // Si estamos en diciembre de 2025
        if (today.getFullYear() === 2025 && today.getMonth() === 11) {
            return today.getDate();
        }
        // Fuera del rango, devolver 0 (ningún día disponible)
        return 0;
    }

    static isDayAvailable(day, testMode = false) {
        if (testMode) return true;
        
        const currentDay = this.getCurrentDay();
        return day <= currentDay && currentDay >= 1 && currentDay <= 24;
    }

    static getDaysUntilChristmas() {
        const today = new Date();
        const christmas = new Date('2025-12-25');
        const diff = christmas - today;
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    }
}

// ===================================
// EFECTOS VISUALES
// ===================================

class ConfettiManager {
    static createConfetti() {
        const container = document.getElementById('confetti-container');
        const emojis = ['🐸', '❤️', '💙', '⚽', '🎄', '✨', '🎁', '⭐'];
        
        for (let i = 0; i < CONFIG.confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3500);
        }
    }
}

// ===================================
// GESTIÓN DEL CALENDARIO
// ===================================

class Calendar {
    constructor() {
        this.dataManager = new DataManager();
        this.currentDay = DateManager.getCurrentDay();
        this.modal = new Modal();
        
        this.init();
    }

    init() {
        this.renderCalendar();
        this.updateProgress();
        this.updateBadges();
        // this.setupTestMode(); // 🚨 DESHABILITADO PARA PRODUCCIÓN
        this.setupKeyboardNavigation();
    }

    renderCalendar() {
        const grid = document.getElementById('calendar-grid');
        grid.innerHTML = '';

        for (let day = 1; day <= CONFIG.totalDays; day++) {
            const door = this.createDoor(day);
            grid.appendChild(door);
        }
    }

    createDoor(day) {
        const door = document.createElement('div');
        door.className = 'door';
        door.setAttribute('role', 'button');
        door.setAttribute('tabindex', '0');
        door.setAttribute('aria-label', `Día ${day}`);
        door.dataset.day = day;

        const isOpened = this.dataManager.isDoorOpened(day);
        const isAvailable = DateManager.isDayAvailable(day, this.dataManager.isTestMode());
        
        if (isOpened) {
            door.classList.add('opened');
        } else if (!isAvailable) {
            door.classList.add('locked');
            door.setAttribute('aria-disabled', 'true');
        } else {
            door.classList.add('available');
        }

        door.innerHTML = `
            <div class="door-inner">
                <div class="door-front">
                    <div class="door-number">${day}</div>
                    <div class="door-label">${this.getDoorLabel(day, isOpened, isAvailable)}</div>
                    <div class="door-icon">${this.getDoorIcon(isOpened, isAvailable)}</div>
                </div>
                <div class="door-back">
                    <div class="door-back-content">🎁</div>
                </div>
            </div>
        `;

        door.addEventListener('click', () => this.handleDoorClick(day, isAvailable, isOpened));
        door.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.handleDoorClick(day, isAvailable, isOpened);
            }
        });

        return door;
    }

    getDoorLabel(day, isOpened, isAvailable) {
        if (isOpened) return '¡Abierto!';
        if (!isAvailable) return 'Bloqueado';
        return 'Diciembre';
    }

    getDoorIcon(isOpened, isAvailable) {
        if (isOpened) return '✓';
        if (!isAvailable) return '🔒';
        return '🐸';
    }

    handleDoorClick(day, isAvailable, isOpened) {
        if (!isAvailable) {
            this.showLockedMessage(day);
            return;
        }

        const doorElement = document.querySelector(`[data-day="${day}"]`);
        doorElement.classList.add('flipped');

        setTimeout(() => {
            this.openDoor(day);
        }, 300);
    }

    showLockedMessage(day) {
        const daysUntil = day - DateManager.getCurrentDay();
        let message = '';
        
        if (daysUntil > 0) {
            message = `🔒 Esta puerta se desbloqueará el ${day} de diciembre. ¡Faltan ${daysUntil} días!`;
        } else {
            message = `🔒 Esta puerta solo está disponible en diciembre de 2024.`;
        }

        alert(message);
    }

    async openDoor(day) {
        const wasOpened = this.dataManager.isDoorOpened(day);
        
        if (!wasOpened) {
            this.dataManager.openDoor(day);
            ConfettiManager.createConfetti();
            
            // Actualizar la puerta visualmente
            const doorElement = document.querySelector(`[data-day="${day}"]`);
            doorElement.classList.remove('available');
            doorElement.classList.add('opened');
            
            this.updateProgress();
            this.checkAndUnlockBadges();
        }

        // Cargar el contenido de la puerta
        await this.modal.open(day);
    }

    updateProgress() {
        const progress = this.dataManager.getProgress();
        const percentage = (progress / CONFIG.totalDays) * 100;

        const progressCount = document.getElementById('progress-count');
        const progressBar = document.getElementById('progress-bar');

        progressCount.textContent = `${progress}/${CONFIG.totalDays}`;
        progressBar.style.width = `${percentage}%`;
        progressBar.setAttribute('aria-valuenow', progress);
    }

    updateBadges() {
        CONFIG.badges.forEach(badgeValue => {
            const badgeElement = document.querySelector(`[data-badge="${badgeValue}"]`);
            if (this.dataManager.isBadgeUnlocked(badgeValue)) {
                badgeElement.classList.add('unlocked');
            }
        });
    }

    checkAndUnlockBadges() {
        const progress = this.dataManager.getProgress();
        CONFIG.badges.forEach(badgeValue => {
            if (progress >= badgeValue && !this.dataManager.isBadgeUnlocked(badgeValue)) {
                this.dataManager.unlockBadge(badgeValue);
                this.updateBadges();
                this.showBadgeNotification(badgeValue);
            }
        });
    }

    showBadgeNotification(badgeValue) {
        const messages = {
            7: '🏆 ¡Primera semana completada! ¡Vamos granota!',
            14: '⭐ ¡Dos semanas! ¡Estás en racha!',
            21: '🎁 ¡Tres semanas! ¡Casi llegamos!',
            24: '🎄 ¡FELIZ NAVIDAD GRANOTA! 🐸 ¡Calendario completo!'
        };

        setTimeout(() => {
            alert(messages[badgeValue]);
        }, 1000);
    }

    setupTestMode() {
        const testModeContainer = document.getElementById('test-mode');
        const testModeToggle = document.getElementById('test-mode-toggle');
        const testModeToggleHeader = document.getElementById('test-mode-toggle-header');
        const btnResetTest = document.getElementById('btn-reset-test');

        // Función para actualizar visibilidad del botón reset
        const updateResetButtonVisibility = (isTestMode) => {
            if (btnResetTest) {
                if (isTestMode) {
                    btnResetTest.classList.add('visible');
                } else {
                    btnResetTest.classList.remove('visible');
                }
            }
        };

        // Mostrar modo prueba con Ctrl+Shift+T o Alt+T (método antiguo)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey && e.shiftKey && e.key === 'T') || (e.altKey && e.key === 't')) {
                e.preventDefault();
                testModeContainer.classList.toggle('visible');
            }
        });

        // Toggle antiguo (hidden)
        if (testModeToggle) {
            testModeToggle.checked = this.dataManager.isTestMode();
            testModeToggle.addEventListener('change', (e) => {
                this.dataManager.setTestMode(e.target.checked);
                if (testModeToggleHeader) {
                    testModeToggleHeader.checked = e.target.checked;
                }
                updateResetButtonVisibility(e.target.checked);
                this.renderCalendar();
                this.updateProgress();
            });
        }

        // Nuevo toggle en header (visible)
        if (testModeToggleHeader) {
            testModeToggleHeader.checked = this.dataManager.isTestMode();
            testModeToggleHeader.addEventListener('change', (e) => {
                this.dataManager.setTestMode(e.target.checked);
                if (testModeToggle) {
                    testModeToggle.checked = e.target.checked;
                }
                updateResetButtonVisibility(e.target.checked);
                this.renderCalendar();
                this.updateProgress();
            });
            
            // Actualizar visibilidad inicial
            updateResetButtonVisibility(this.dataManager.isTestMode());
        }

        // Botón Reset - Limpiar todo el progreso
        if (btnResetTest) {
            btnResetTest.addEventListener('click', () => {
                this.resetAllProgress();
            });
        }
    }

    resetAllProgress() {
        // Pedir confirmación
        const confirmed = confirm(
            '⚠️ RESETEAR TODO\n\n' +
            '¿Estás seguro de que quieres resetear todo el progreso?\n\n' +
            'Esto borrará:\n' +
            '• Todas las puertas abiertas\n' +
            '• Todas las insignias desbloqueadas\n' +
            '• El progreso guardado\n' +
            '• El estado del modo prueba\n\n' +
            'La aplicación quedará como recién publicada.\n\n' +
            '¿Continuar?'
        );

        if (confirmed) {
            // Mostrar mensaje de confirmación final
            const doubleConfirm = confirm(
                '🔄 ÚLTIMA CONFIRMACIÓN\n\n' +
                '¿Estás ABSOLUTAMENTE seguro?\n\n' +
                'Esta acción NO se puede deshacer.'
            );

            if (doubleConfirm) {
                // Limpiar localStorage
                localStorage.clear();
                
                // Mostrar mensaje de éxito
                alert('✅ ¡Reseteo completo!\n\nLa aplicación se recargará ahora.');
                
                // Recargar la página
                location.reload();
            }
        }
    }

    setupKeyboardNavigation() {
        // Permitir navegación con flechas entre puertas
        document.addEventListener('keydown', (e) => {
            if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
            
            const focused = document.activeElement;
            if (!focused.classList.contains('door')) return;

            e.preventDefault();
            const doors = Array.from(document.querySelectorAll('.door'));
            const currentIndex = doors.indexOf(focused);
            let nextIndex;

            switch(e.key) {
                case 'ArrowLeft':
                    nextIndex = currentIndex - 1;
                    break;
                case 'ArrowRight':
                    nextIndex = currentIndex + 1;
                    break;
                case 'ArrowUp':
                    nextIndex = currentIndex - 4; // Asumiendo 4 columnas en desktop
                    break;
                case 'ArrowDown':
                    nextIndex = currentIndex + 4;
                    break;
            }

            if (doors[nextIndex]) {
                doors[nextIndex].focus();
            }
        });
    }
}

// ===================================
// GESTIÓN DEL MODAL
// ===================================

class Modal {
    constructor() {
        this.modal = document.getElementById('modal');
        this.overlay = document.getElementById('modal-overlay');
        this.closeBtn = document.getElementById('modal-close');
        this.title = document.getElementById('modal-title');
        this.body = document.getElementById('modal-body');
        this.shareBtn = document.getElementById('btn-share');

        this.currentDay = null;

        this.setupEventListeners();
    }

    setupEventListeners() {
        this.closeBtn.addEventListener('click', () => this.close());
        this.overlay.addEventListener('click', () => this.close());
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.close();
            }
        });

        this.shareBtn.addEventListener('click', () => this.share());
    }

    async open(day) {
        this.currentDay = day;
        this.title.textContent = `Día ${day} de Diciembre 🐸`;
        
        // Cargar contenido del día
        await this.loadContent(day);
        
        this.modal.classList.add('active');
        this.modal.setAttribute('aria-hidden', 'false');
        this.closeBtn.focus();
    }

    close() {
        this.modal.classList.remove('active');
        this.modal.setAttribute('aria-hidden', 'true');
    }

    async loadContent(day) {
        this.body.innerHTML = '<div style="text-align: center;">Cargando...</div>';

        try {
            // Intentar cargar contenido desde la carpeta assets
            const response = await fetch(`assets/${day}/content.json`);
            
            if (response.ok) {
                const content = await response.json();
                this.renderContent(content);
            } else {
                // Si no existe el archivo, mostrar contenido por defecto
                this.renderDefaultContent(day);
            }
        } catch (error) {
            console.log('No se encontró contenido personalizado, mostrando por defecto');
            this.renderDefaultContent(day);
        }
    }

    renderContent(content) {
        let html = '';

        if (content.image) {
            html += `<img src="assets/${this.currentDay}/${content.image}" alt="${content.title || 'Imagen del día'}" loading="lazy">`;
        }

        if (content.title) {
            html += `<h3 style="color: var(--color-oro); margin-bottom: 1rem; font-size: 1.5rem;">${content.title}</h3>`;
        }

        if (content.text) {
            html += `<p>${content.text}</p>`;
        }

        if (content.video) {
            html += `<video controls style="max-width: 100%; border-radius: 12px; margin-top: 1rem;">
                <source src="assets/${this.currentDay}/${content.video}" type="video/mp4">
                Tu navegador no soporta videos.
            </video>`;
        }

        if (content.link) {
            html += `<a href="${content.link.url}" target="_blank" rel="noopener noreferrer" 
                style="display: inline-block; margin-top: 1rem; color: var(--color-oro); text-decoration: underline;">
                ${content.link.text || 'Ver más'}
            </a>`;
        }

        this.body.innerHTML = html;
    }

    renderDefaultContent(day) {
        const defaultMessages = [
            '🐸 ¡Amunt Llevant! Otro día más cerca de la Navidad granota.',
            '❤️💙 El espíritu granota está en el aire.',
            '⚽ Cada día es un partido ganado hacia la Navidad.',
            '🎄 La magia de la Navidad se viste de granate y azul.',
            '✨ Un día más de pasión levantinista.',
            '🎁 La familia granota te desea felices fiestas.',
            '🐸 ¡Seguimos sumando días y alegrías!',
            '❤️ El corazón granota late más fuerte en Navidad.'
        ];

        const message = defaultMessages[day % defaultMessages.length];

        this.body.innerHTML = `
            <div style="text-align: center; padding: 2rem 0;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🐸</div>
                <p style="font-size: 1.2rem; line-height: 1.8;">${message}</p>
                <p style="margin-top: 1.5rem; opacity: 0.8; font-size: 0.95rem;">
                    <em>Añade tu propio contenido en: assets/${day}/content.json</em>
                </p>
            </div>
        `;
    }

    async share() {
        const shareData = {
            title: `Calendario de Adviento Granota - Día ${this.currentDay}`,
            text: `¡He abierto el día ${this.currentDay} del Calendario de Adviento del Levante UD! 🐸🎄`,
            url: window.location.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                // Fallback: copiar al portapapeles
                await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
                alert('¡Enlace copiado al portapapeles! 📋');
            }
        } catch (error) {
            console.log('Error al compartir:', error);
        }
    }
}

// ===================================
// INICIALIZACIÓN
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar el formulario de contacto
    new ContactFormManager();
    
    // Inicializar el countdown manager
    const countdownManager = new CountdownManager();
    
    // Solo inicializar el calendario si no estamos en countdown
    // 🚨 PRODUCCIÓN: Solo se inicializa si la fecha ha llegado
    if (countdownManager.isLaunchDateReached()) {
        new Calendar();
        
        // Easter egg: Doble click en el título para resetear
        const title = document.querySelector('.header-title');
        if (title) {
            title.addEventListener('dblclick', () => {
                if (confirm('¿Quieres resetear todo el progreso del calendario?')) {
                    localStorage.clear();
                    location.reload();
                }
            });
        }
    }
});

// ===================================
// SERVICE WORKER (opcional para PWA)
// ===================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Descomenta esta línea si creas un service-worker.js
        // navigator.serviceWorker.register('service-worker.js');
    });
}

