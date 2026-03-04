// common JS
document.addEventListener('DOMContentLoaded', function () {
  console.log('common loaded');
});

window.POPUP = window.POPUP || {};
window.POPUP.modal = {
  open({ id }) {
    const modal = document.getElementById(id);
    if (!modal) return;

    const wrapper = modal.closest('.modal');
    if (!wrapper) return;

    wrapper.style.display = 'block';
    document.body.style.overflow = 'hidden';
  },

  close({ id }) {
    const modal = document.getElementById(id);
    if (!modal) return;

    const wrapper = modal.closest('.modal');
    if (!wrapper) return;

    wrapper.style.display = 'none';
    document.body.style.overflow = '';
  },
};
