async function obtenerSucursales() {
    try {
        const response = await fetch('./assets/data/datos.json');
        if (!response.ok) {
            throw new Error('Error al obtener las sucursales');
        }
        const data = await response.json();
        return data.sucursales || [];
    } catch (error) {
        console.error('Error al obtener las sucursales:', error);
        throw error;
    }
}

async function renderSucursales() {
    const contenedor = document.getElementById('sucursales-list');
    if (!contenedor) return;

    try {
        const sucursales = await obtenerSucursales();
        contenedor.innerHTML = sucursales.map((sucursal) => `
            <article class="card">
                <h3>${sucursal.nombre}</h3>
                <p><strong>Dirección:</strong> ${sucursal.direccion}</p>
                <p><strong>Teléfono:</strong> ${sucursal.telefono}</p>
                <p><strong>Horario:</strong> ${sucursal.horario}</p>
                <a class="text-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${sucursal.direccion}, ${sucursal.nombre}, Puebla, México`)}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
            </article>
        `).join('');
    } catch (error) {
        contenedor.innerHTML = '<p>No se pudieron cargar las sucursales.</p>';
    }
}

window.renderSucursales = renderSucursales;