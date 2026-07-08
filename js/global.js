document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('toggle-luces');
    if (!toggleBtn) return;

    // Recuperar la preferencia del usuario desde localStorage
    const savedMode = localStorage.getItem('theme');
    
    // Si hay una preferencia guardada y es 'dark', activar modo oscuro
    if (savedMode === 'dark') {
        document.body.classList.add('noche-profunda');
        toggleBtn.textContent = 'Encender las Luces';
    }

    toggleBtn.addEventListener('click', () => {
        // Alternar la clase noche-profunda en el body
        document.body.classList.toggle('noche-profunda');
        
        // Comprobar si el modo oscuro está activo
        const isDarkMode = document.body.classList.contains('noche-profunda');
        
        // Guardar la preferencia
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        
        // Actualizar el texto del botón
        toggleBtn.textContent = isDarkMode ? 'Encender las Luces' : 'Apagar las Luces';
    });
});
