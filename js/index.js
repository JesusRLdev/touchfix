document.addEventListener('DOMContentLoaded', async () => {
  const app = document.getElementById('app');

  const views = {
    inicio: 'vistas/inicio.html',
    servicios: 'vistas/servicios.html',
    sucursales: 'vistas/sucursales.html',
    contacto: 'vistas/contacto.html'
  };

  const dataResponse = await fetch('./assets/data/datos.json');
  const data = await dataResponse.json();

  async function loadView(viewName) {
    const response = await fetch(views[viewName]);
    const html = await response.text();
    app.innerHTML = html;

    if (viewName === 'inicio') {
      document.getElementById('inicio-titulo').textContent = data.inicio.titulo;
      document.getElementById('inicio-descripcion').textContent = data.inicio.descripcion;
      document.getElementById('inicio-subtitulo').textContent = data.inicio.subtitulo;
      document.getElementById('inicio-panel').textContent = data.inicio.panel;
    }

    if (viewName === 'servicios') {
      document.getElementById('servicios-titulo').textContent = 'Nuestros servicios';
      document.getElementById('servicios-descripcion').textContent = 'Ofrecemos soluciones para mantener tus equipos funcionando correctamente.';
      const list = document.getElementById('servicios-list');
      list.innerHTML = data.servicios.map((servicio) => `
        <article class="card">
          <div class="service-icon"><i class="bi ${servicio.icono}"></i></div>
          <h3>${servicio.nombre}</h3>
          <p>${servicio.descripcion}</p>
        </article>
      `).join('');
    }

    if (viewName === 'contacto') {
      document.getElementById('contacto-titulo').textContent = data.contacto.titulo;
      document.getElementById('contacto-descripcion').textContent = data.contacto.descripcion;
      document.getElementById('contacto-telefono').textContent = data.contacto.telefono;
      document.getElementById('contacto-telefono').href = `tel:${data.contacto.telefono}`;
      document.getElementById('contacto-whatsapp').textContent = data.contacto.whatsapp;
      document.getElementById('contacto-whatsapp').href = `https://wa.me/${data.contacto.whatsapp.replace(/[^0-9]/g, '')}`;
    }

    if (viewName === 'sucursales' && typeof window.renderSucursales === 'function') {
      window.renderSucursales();
    }

    app.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.view === viewName);
    });
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('.nav-link');
    if (!link) return;

    event.preventDefault();
    if (link.dataset.view) {
      loadView(link.dataset.view);
    }
  });

  loadView('inicio');
});
