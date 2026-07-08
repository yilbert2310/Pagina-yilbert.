
        // 1. Efecto mecanografiado (Typewriter) para el Eslogan
        const tagline = document.querySelector('.tagline');
        const textoOriginal = tagline.textContent;
        tagline.textContent = ''; 
        let index = 0;

        function escribirEfecto() {
            if (index < textoOriginal.length) {
                tagline.textContent += textoOriginal.charAt(index);
                index++;
                setTimeout(escribirEfecto, 45); 
            }
        }
        window.addEventListener('DOMContentLoaded', escribirEfecto);

        // 2. Sistema de Alertas Aleatorias en Vivo
        const alertas = [
            "Se reporta un silbido extraño cerca...",
            "Viento inusual detectado en los caminos de la sabana.",
            "Cminantes evitan transitar el viejo paso del río por avistamiento de luces.",
            "Mas te vale no salir en las noches."
        ];
        const textoAlerta = document.getElementById('texto-alerta');
        
        function rotarAlertas() {
            const numAleatorio = Math.floor(Math.random() * alertas.length);
            textoAlerta.textContent = alertas[numAleatorio];
        }
        rotarAlertas();
        setInterval(rotarAlertas, 7000); // Cambia la alerta simulada cada 7 segundos

        // 3. Sistema Interactiva: MODO NOCHE PROFUNDA
        const btnLuces = document.getElementById('toggle-luces');
        
        btnLuces.addEventListener('click', () => {
            document.body.classList.toggle('noche-profunda');
            
            if (document.body.classList.contains('noche-profunda')) {
                btnLuces.textContent = " Encender la Linterna";
                btnLuces.style.borderColor = "#ff3333";
                btnLuces.style.color = "#ff3333";
            } else {
                btnLuces.textContent = " Apagar las Luces";
                btnLuces.style.borderColor = "#d4af37";
                btnLuces.style.color = "#d4af37";
            }
        });

        // 4. Iluminación reactiva en la tabla
        const filasTabla = document.querySelectorAll('.tabla-registro tbody tr');
        filasTabla.forEach(fila => {
            fila.addEventListener('mouseenter', () => {
                const celdaPeligro = fila.querySelector('td:last-child').textContent.trim();
                if (celdaPeligro === "Extremo") {
                    fila.style.backgroundColor = "rgba(255, 0, 0, 0.15)";
                } else if (celdaPeligro === "Alto") {
                    fila.style.backgroundColor = "rgba(212, 175, 55, 0.15)";
                }
                fila.style.transition = "background-color 0.3s ease";
            });
            fila.addEventListener('mouseleave', () => {
                fila.style.backgroundColor = 'transparent';
            });
        });
 