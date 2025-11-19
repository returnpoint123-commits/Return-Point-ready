<script>
  const settingsBtn = document.getElementById('settings');
  const toolbar = document.getElementById('toolbar');

  settingsBtn.addEventListener('click', () => {
    settingsBtn.classList.toggle('active');
    toolbar.classList.toggle('active');
  });
</script>
