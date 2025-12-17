/**
 * CONCEPT 2: DAS PORTAL
 * Interaction logic for the portal entrance experience
 */

document.addEventListener('DOMContentLoaded', () => {
  const portal = document.getElementById('portal');
  const contactLayer = document.getElementById('contactLayer');
  const enterButton = document.getElementById('enterButton');
  const backButton = document.getElementById('backButton');
  const nameInput = document.getElementById('name');

  /**
   * Show the contact layer with animation
   */
  function openContactLayer() {
    portal.classList.add('hidden');
    contactLayer.classList.add('active');

    // Focus first input after animation
    setTimeout(() => {
      nameInput.focus();
    }, 600);
  }

  /**
   * Hide the contact layer and return to portal
   */
  function closeContactLayer() {
    contactLayer.classList.remove('active');
    portal.classList.remove('hidden');

    // Focus enter button after animation
    setTimeout(() => {
      enterButton.focus();
    }, 400);
  }

  // Event listeners
  enterButton.addEventListener('click', openContactLayer);
  backButton.addEventListener('click', closeContactLayer);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    // Enter key on portal triggers entrance
    if (e.key === 'Enter' && document.activeElement === enterButton) {
      openContactLayer();
    }

    // Escape key returns to portal
    if (e.key === 'Escape' && contactLayer.classList.contains('active')) {
      closeContactLayer();
    }
  });

  // Prevent scrolling
  document.body.addEventListener('touchmove', (e) => {
    e.preventDefault();
  }, { passive: false });

  // Form submission handling (Formspree will handle the actual submission)
  const form = contactLayer.querySelector('form');
  form.addEventListener('submit', (e) => {
    const submitButton = form.querySelector('.submit-button');
    submitButton.textContent = 'Wird gesendet...';
    submitButton.disabled = true;
  });
});
