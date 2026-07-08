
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

        // 2. MODO NOCHE PROFUNDA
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

        // 3. CONTROL DEL CARRUSEL DE IMÁGENES (Maneja las 5 imágenes de forma cíclica)
        const slides = document.querySelectorAll('.carousel-slide');
        const btnPrev = document.querySelector('.btn-prev');
        const btnNext = document.querySelector('.btn-next');
        let slideActual = 0;

        function mostrarSlide(indice) {
            slides.forEach(slide => slide.classList.remove('active'));
            
            if (indice >= slides.length) { slideActual = 0; }
            else if (indice < 0) { slideActual = slides.length - 1; }
            else { slideActual = indice; }
            
            slides[slideActual].classList.add('active');
        }

        btnNext.addEventListener('click', () => mostrarSlide(slideActual + 1));
        btnPrev.addEventListener('click', () => mostrarSlide(slideActual - 1));

        // Rotación automática cada 4.5 segundos
        setInterval(() => {
            mostrarSlide(slideActual + 1);
        }, 4500);


        // 4. ENVÍO DE FORMULARIO CONECTADO CON TU NÚMERO DE WHATSAPP
        document.getElementById('form-whatsapp').addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            const nombre = document.getElementById('nombre').value;
            const origen = document.getElementById('origen').value;
            const escuchado = document.querySelector('input[name="escuchado"]:checked').value;
            const opinion = document.getElementById('opinion').value;

            // Número destino configurado en código internacional para Venezuela (58 + 4247606503)
            const numeroTelefono = "584247606503"; 

            // Estructura del mensaje para WhatsApp
            const mensajeRaw = `*📜 NUEVO REPORTE: EL SILBÓN*\n\n` +
                               `*👤 Nombre:* ${nombre}\n` +
                               `*📍 Región:* ${origen}\n` +
                               `*👂 ¿Ha escuchado el silbido?:* ${escuchado}\n\n` +
                               `*💀 Lo que más le aterra:* \n"${opinion}"`;

            const mensajeCodificado = encodeURIComponent(mensajeRaw);
            const urlWhatsApp = `https://wa.me/${numeroTelefono}?text=${mensajeCodificado}`;

            window.open(urlWhatsApp, '_blank');
        });
    