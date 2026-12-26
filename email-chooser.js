  const emailChooser = document.getElementById('contact-email-chooser');
  document.querySelectorAll('[data-email-chooser]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (typeof emailChooser.showModal !== 'function') return;
      event.preventDefault();
      emailChooser.showModal();
    });
  });
  // The default Mail link uses a native mailto navigation to the top-level browsing context.
  // It has no click handler; iPadOS selects the installed default email app.
  document.getElementById('copy-contact-email').addEventListener('click', async function () {
    const address = document.getElementById('contact-email-address');
    const status = document.getElementById('email-copy-status');
    try {
      await navigator.clipboard.writeText(address.textContent);
      status.textContent = 'Email address copied.';
    } catch (error) {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(address);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = 'Select and copy the email address above.';
    }
  });
