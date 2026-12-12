document.addEventListener('DOMContentLoaded', async () => {
  const app = document.getElementById('app');

  const views = {
    inicio: 'vistas/inicio.html',
    servicios: 'vistas/servicios.html',
    sucursales: 'vistas/sucursales.html',
    contacto: 'vistas/contacto.html'
  };

  const pageTitles = {
    inicio: 'Reparación de celulares y computadoras en Puebla | Touch Fix',
    servicios: 'Servicios de reparación y soporte técnico en Puebla | Touch Fix',
    sucursales: 'Sucursales Touch Fix en Puebla | Direcciones y horarios',
    contacto: 'Contacto Touch Fix | WhatsApp y teléfono en Puebla'
  };

  const pageDescriptions = {
    inicio: 'Reparación de celulares, tablets, laptops y computadoras en Puebla. Diagnóstico, mantenimiento, cableado estructurado y soluciones web.',
    servicios: 'Consulta todos los servicios de Touch Fix en Puebla: celulares, tablets, laptops, computadoras, cableado estructurado y páginas web.',
    sucursales: 'Encuentra direcciones, teléfonos y horarios de las sucursales Touch Fix en Puebla y Santa Martha Hidalgo.',
    contacto: 'Contáctanos por teléfono o WhatsApp para solicitar diagnóstico y orientación sobre la reparación de tu equipo.'
  };

  const dataResponse = await fetch('./assets/data/datos.json');
  const data = await dataResponse.json();

  async function loadView(viewName) {
    const response = await fetch(views[viewName]);
    const html = await response.text();
    app.innerHTML = html;
    document.title = pageTitles[viewName];
    document.querySelector('meta[name="description"]').setAttribute('content', pageDescriptions[viewName]);
    document.querySelector('meta[property="og:title"]').setAttribute('content', pageTitles[viewName]);
    document.querySelector('meta[property="og:description"]').setAttribute('content', pageDescriptions[viewName]);
    document.querySelector('meta[name="twitter:title"]').setAttribute('content', pageTitles[viewName]);
    document.querySelector('meta[name="twitter:description"]').setAttribute('content', pageDescriptions[viewName]);
    window.history.replaceState(null, '', `#${viewName}`);
    document.getElementById('app').setAttribute('aria-busy', 'false');

    if (viewName === 'inicio') {
      document.getElementById('inicio-titulo').textContent = data.inicio.titulo;
      document.getElementById('inicio-descripcion').textContent = data.inicio.descripcion;
      document.getElementById('inicio-subtitulo').textContent = data.inicio.subtitulo;
      document.getElementById('inicio-panel').textContent = data.inicio.panel;
    }

    if (viewName === 'servicios') {
      document.getElementById('servicios-titulo').textContent = 'Servicios de reparación y soluciones tecnológicas';
      document.getElementById('servicios-descripcion').textContent = 'Reparamos celulares, tablets, laptops y computadoras. También ofrecemos cableado estructurado, desarrollo de páginas web y venta de equipos.';
      const list = document.getElementById('servicios-list');
      list.innerHTML = data.servicios.map((servicio) => `
        <article class="card">
          <img src="${servicio.imagen}" alt="${servicio.nombre} en Touch Fix Puebla" class="card-image" width="640" height="360" loading="lazy">
          <div class="service-icon"><i class="bi ${servicio.icono}"></i></div>
          <h3>${servicio.nombre}</h3>
          <p>${servicio.descripcion}</p>
          <a href="https://wa.me/522227691950" class="text-link" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>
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

    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.view === viewName);
    });
  }

  function getCurrentView() {
    const viewName = window.location.hash.slice(1);
    return views[viewName] ? viewName : 'inicio';
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('.nav-link');
    if (!link) return;

    if (link.dataset.view) {
      event.preventDefault();
      const viewName = link.dataset.view;
      if (window.location.hash !== `#${viewName}`) {
        window.history.pushState(null, '', `#${viewName}`);
      }
      loadView(viewName);
    }
  });

  window.addEventListener('popstate', () => loadView(getCurrentView()));
  loadView(getCurrentView());
});
