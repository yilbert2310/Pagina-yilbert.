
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

        // 2. Sistema de encendido/apagado de Modo Noche
        const btnLuces = document.getElementById('toggle-luces');
        btnLuces.addEventListener('click', () => {
            document.body.classList.toggle('noche-profunda');
            if (document.body.classList.contains('noche-profunda')) {
                btnLuces.textContent = "☀️ Encender la Linterna";
                btnLuces.style.borderColor = "#ff3333";
                btnLuces.style.color = "#ff3333";
            } else {
                btnLuces.textContent = "🌙 Apagar las Luces";
                btnLuces.style.borderColor = "#d4af37";
                btnLuces.style.color = "#d4af37";
            }
        });

        // 3. Envío estructurado del expediente directamente a tu número de WhatsApp
        document.getElementById('form-sayona').addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            const informante = document.getElementById('informante').value;
            const objetivo = document.getElementById('objetivo').value;
            const zona = document.getElementById('zona').value;
            const gravedad = document.getElementById('gravedad').value;
            const detalles = document.getElementById('detalles').value;

            // Tu número asignado configurado en formato internacional
            const numeroTelefono = "584247606503"; 

            const mensajeRaw = `*🚨 ALERTA DE INFIDELIDAD: CASO LA SAYONA*\n\n` +
                               `*🕵️‍♂️ Reportado por:* ${informante}\n` +
                               `*🎯 Infiel bajo sospecha:* ${objetivo}\n` +
                               `*📍 Ubicación:* ${zona}\n` +
                               `*⚡ Gravedad de conducta:* ${gravedad}\n\n` +
                               `*📝 Detalles del caso:* \n"${detalles}"`;

            const mensajeCodificado = encodeURIComponent(mensajeRaw);
            const urlWhatsApp = `https://wa.me/${numeroTelefono}?text=${mensajeCodificado}`;

            window.open(urlWhatsApp, '_blank');
        });
   