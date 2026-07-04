document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  const navLinks = document.querySelectorAll('.nav-link');

  const views = {
    inicio: 'vistas/inicio.html',
    servicios: 'vistas/servicios.html',
    sucursales: 'vistas/sucursales.html',
    contacto: 'vistas/contacto.html'
  };

  async function loadView(viewName) {
    const response = await fetch(views[viewName]);
    const html = await response.text();
    app.innerHTML = html;

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.view === viewName);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      loadView(link.dataset.view);
    });
  });

  loadView('inicio');
});
