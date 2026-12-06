const form   = document.querySelector('#kontaktform');
const status = document.querySelector('#kontakt-status');

form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.hidden = true;
    status.textContent = 'Tack för ditt meddelande! Jag hör av mig så snart jag kan.';
});
