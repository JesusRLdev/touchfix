async function obtenerSucursales() {
    try {
        const response = await fetch('../assets/data/sucursales.json');
        if (!response.ok) {
            throw new Error('Error al obtener las sucursales');
        }
        const sucursales = await response.json();
        return sucursales;
    } catch (error) {
        console.error('Error al obtener las sucursales:', error);
        throw error;
    }
}