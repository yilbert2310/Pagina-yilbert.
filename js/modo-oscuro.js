document.addEventListener('DOMContentLoaded', () => {
    const btnLuces = document.getElementById('toggle-luces');
    const body = document.body;

    // Comprobar si ya estaba oscuro
    if (localStorage.getItem('modoOscuro') === 'activado') {
        body.classList.add('noche-profunda');
        if(btnLuces) btnLuces.textContent = 'Encender la Linterna';
    }

    if(btnLuces) {
        btnLuces.addEventListener('click', () => {
            body.classList.toggle('noche-profunda');
            if (body.classList.contains('noche-profunda')) {
                localStorage.setItem('modoOscuro', 'activado');
                btnLuces.textContent = 'Encender la Linterna';
            } else {
                localStorage.setItem('modoOscuro', 'desactivado');
                btnLuces.textContent = 'Apagar las Luces';
            }
        });
    }
});
