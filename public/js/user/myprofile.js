document.addEventListener('DOMContentLoaded', () => {
    const settingsBtn = document.getElementById("settings-btn");
    const dropdownMenu = document.getElementById("dropdown-menu");

    // Toggle dropdown
    if (settingsBtn && dropdownMenu) {
        settingsBtn.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();
            dropdownMenu.classList.toggle("show");
        });

        document.addEventListener("click", function (event) {
            if (!event.target.closest(".menu-container")) {
                dropdownMenu.classList.remove("show");
            }
        });
    }

    // Tab switching
    const tabLinks = document.querySelectorAll('.settings-link');
    const tabContents = document.querySelectorAll('.tab-content');

   tabLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Retire l'onglet actif
        tabLinks.forEach(tab => tab.classList.remove('active'));
        tabContents.forEach(content => {
            content.classList.remove('active');
            content.style.display = 'none'; // Masquer tous les contenus
        });

        // Active l'onglet cliqué
        this.classList.add('active');
        const tabId = this.getAttribute('data-tab');
        const selectedTab = document.getElementById(tabId);
        if (selectedTab) {
            selectedTab.classList.add('active');
            selectedTab.style.display = 'block'; // Afficher le bon contenu
        }
    });
});


    // File upload preview
    const fileInput = document.querySelector('.file-input');
    const profileImage = document.querySelector('.profile-image');
    const uploadBtn = document.querySelector('.btn-outline');

    if (fileInput && profileImage) {
        fileInput.addEventListener('change', function (event) {
            const file = event.target.files[0];
            if (!file) return;
            if (!file.type.startsWith('image/')) {
                alert("Veuillez sélectionner une image valide.");
                return;
            }

            const reader = new FileReader();
            reader.onload = function (e) {
                profileImage.src = e.target.result;
            };
            reader.readAsDataURL(file);
        });
    }

    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => {
            fileInput.click();
        });
    }

    // Reset photo button
    const resetBtn = document.querySelector('.profile-photo .btn-default');
    if (resetBtn) {
        resetBtn.addEventListener('click', function () {
            showConfirmModal('Are you sure you want to reset your profile photo?', function () {
                showNotification('Profile photo reset successfully!');
            });
        });
    }

    // Menu mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
    const register = document.querySelector('.register');

    if (menuToggle && menu && register) {
        menuToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            menu.classList.toggle('active');
            register.classList.toggle('active');
        });

        document.addEventListener('click', function () {
            menu.classList.remove('active');
            register.classList.remove('active');
        });
    }

    // Confirm modal
    function showConfirmModal(message, confirmCallback) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';

        const modal = document.createElement('div');
        modal.className = 'modal-container';

        const messageElement = document.createElement('p');
        messageElement.textContent = message;

        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'modal-buttons';

        const confirmButton = document.createElement('button');
        confirmButton.className = 'btn btn-primary modal-btn';
        confirmButton.textContent = 'Yes';
        confirmButton.addEventListener('click', function () {
            document.body.removeChild(overlay);
            if (confirmCallback) confirmCallback();
        });

        const cancelButton = document.createElement('button');
        cancelButton.className = 'btn btn-default modal-btn';
        cancelButton.textContent = 'No';
        cancelButton.addEventListener('click', function () {
            document.body.removeChild(overlay);
        });

        buttonsContainer.appendChild(confirmButton);
        buttonsContainer.appendChild(cancelButton);
        modal.appendChild(messageElement);
        modal.appendChild(buttonsContainer);
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
    }

    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Save confirmation
    const saveBtn = document.querySelector('.btn-primary');
    if (saveBtn) {
        saveBtn.addEventListener('click', function () {
            showConfirmModal('Are you sure you want to save?', function () {
                showNotification('Changes saved successfully!');
            });
        });
    }

    const cancelBtn = document.querySelector('.buttons-container .btn-default');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function () {
            showConfirmModal('Are you sure you want to cancel?', function () {
                window.location.reload();
            });
        });
    }
});
