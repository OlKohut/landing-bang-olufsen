const form = document.getElementById('subscribe');

if (form) {
  const success = form.querySelector('.subscribe__success');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isValid = form.checkValidity();
    form.classList.toggle('subscribe--invalid', !isValid);

    if (isValid && success) {
      success.hidden = false;
      form.reset();
    }
  });
}
