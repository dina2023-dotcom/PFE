// Sélection du bouton et du menu
const settingsBtn = document.getElementById('settings-btn');
const dropdownMenu = document.getElementById('dropdown-menu');

// Afficher/Masquer le menu déroulant quand on clique sur "Settings"
settingsBtn.addEventListener('click', function (event) {
  event.preventDefault(); // Empêche le lien de suivre une URL
  event.stopPropagation(); // Empêche la propagation du clic
  dropdownMenu.classList.toggle('show');
});

// Cacher le menu si on clique ailleurs
document.addEventListener('click', function (event) {
  if (!event.target.closest('.menu-container')) {
    dropdownMenu.classList.remove('show');
  }
});


// Fonction pour ouvrir et afficher le modal
function openModal(imageSrc, title, description) {
  const modal = document.getElementById('detail-modal');
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');

  if (modal && modalImage && modalTitle && modalDescription) {
    modalImage.src = imageSrc;
    modalTitle.textContent = title;
    modalDescription.textContent = description;

    // Active les styles déjà définis dans ton CSS
    modal.style.display = 'flex';           // rend visible
    modal.style.visibility = 'visible';     // rend visible (en cas de hidden)
    modal.style.opacity = '1';              // rend visible (si transition opacity)
  }
}


function closeModal() {
  const modal = document.getElementById('detail-modal');
  if (modal) {
    modal.style.display = 'none';         // cache la fenêtre
    modal.style.visibility = 'hidden';
    modal.style.opacity = '0';
  }
}


// Initialisation après le chargement du DOM
document.addEventListener('DOMContentLoaded', function () {
  // Fermeture via le bouton ×
  const closeButton = document.querySelector('.close-btn');
  if (closeButton) {
    closeButton.addEventListener('click', closeModal);
  }

  // Fermeture en cliquant à l'extérieur
  const modal = document.getElementById('detail-modal');
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === this) {
        closeModal();
      }
    });
  }
// Configuration des données pour chaque bouton
// Remplacer les anciens boutons caractéristiques par détection dynamique
document.querySelectorAll('.characteristics-btn').forEach((element) => {
  element.addEventListener('click', () => {
    const image = element.dataset.img;
    const title = element.dataset.title;
    const desc = element.dataset.desc;
    openModal(image, title, desc);
  });
});

  // Attachement des événements à tous les boutons
 
  // Fermeture avec la touche Escape
  document.addEventListener('keydown', function (e) {
    if (
      e.key === 'Escape' &&
      modal &&
      modal.style.visibility === 'visible'
    ) {
      closeModal();
    }
  });
});
