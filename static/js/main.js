// EFECTO TYPEWRITER
const textArray = ["Juan Chávez E.", "Full Stack Developer"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeTarget = document.getElementById("typewriter");

function type() {
    const currentText = textArray[textIndex];
     
    if (isDeleting) {
        typeTarget.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typeTarget.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = 100;
    if (isDeleting) {
        typeSpeed /= 2;
    }

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000; // Pausa al terminar
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 500; // Pausa antes de la siguiente palabra
    }

    setTimeout(type, typeSpeed);
}

document.addEventListener("DOMContentLoaded", type);


// ANIMACIONES CON SCROLL REVEAL
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });
        
    setTimeout(() => {
        reveals.forEach(reveal => {
            const rect = reveal.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                reveal.classList.add('active');
                revealObserver.unobserve(reveal);
            }
        });
    }, 100);
});


// FILTRADO DE PROYECTOS
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (filterValue !== 'todos' && !itemCategory.includes(filterValue)) {
                    item.classList.add('fade-out');
                }
            });

            setTimeout(() => {
                projectItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    
                    if (filterValue === 'todos' || itemCategory.includes(filterValue)) {
                        item.classList.remove('hide');
                        
                        setTimeout(() => {
                            item.classList.remove('fade-out');
                        }, 50);
                    } else {
                        item.classList.add('hide');
                    }
                });
            }, 100); 
        });
    });
});


// INFINITE SKILLS SLIDER
document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('.skills-slider');
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;
    let animationId;
    let autoScrollSpeed = 1.30; 
    let exactScroll = 0; 

    function autoScroll() {
        if (!isDown) {
            exactScroll += autoScrollSpeed;
            slider.scrollLeft = exactScroll;
            
            if (slider.scrollLeft >= slider.scrollWidth / 2) {
                exactScroll -= slider.scrollWidth / 2;
                slider.scrollLeft = exactScroll;
            } else if (slider.scrollLeft <= 0) {
                exactScroll += slider.scrollWidth / 2;
                slider.scrollLeft = exactScroll;
            }
        }
        animationId = requestAnimationFrame(autoScroll);
    }

    exactScroll = slider.scrollLeft;
    autoScroll();

    slider.addEventListener('mouseenter', () => cancelAnimationFrame(animationId));

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        cancelAnimationFrame(animationId);
    });

    slider.addEventListener('mouseleave', () => {
        if (!isDown) {
            exactScroll = slider.scrollLeft;
            autoScroll();
        } else {
            isDown = false;
            exactScroll = slider.scrollLeft;
            autoScroll();
        }
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        exactScroll = slider.scrollLeft;
        autoScroll();
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 1.5;
        slider.scrollLeft = scrollLeft - walk;

        if (slider.scrollLeft >= slider.scrollWidth / 2) {
            slider.scrollLeft -= slider.scrollWidth / 2;
            startX = e.pageX - slider.offsetLeft; 
            scrollLeft = slider.scrollLeft;
        } else if (slider.scrollLeft <= 0) {
            slider.scrollLeft += slider.scrollWidth / 2;
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        }
    });

    slider.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        cancelAnimationFrame(animationId);
    });

    slider.addEventListener('touchend', () => {
        isDown = false;
        exactScroll = slider.scrollLeft;
        autoScroll();
    });

    slider.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - slider.offsetLeft;
        const walk = (x - startX) * 1.5;
        slider.scrollLeft = scrollLeft - walk;

        if (slider.scrollLeft >= slider.scrollWidth / 2) {
            slider.scrollLeft -= slider.scrollWidth / 2;
            startX = e.touches[0].pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        } else if (slider.scrollLeft <= 0) {
            slider.scrollLeft += slider.scrollWidth / 2;
            startX = e.touches[0].pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        }
    });
});


// FORMULARIO DE CONTACTO
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.contact-form form');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtn.style.cursor = 'not-allowed';
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    window.location.href = '/gracias.html';
                } else {
                    alert("Hubo un problema al procesar tu solicitud. Por favor, intenta de nuevo.");
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.cursor = 'pointer';
                    submitBtn.innerHTML = originalText;
                }
            } catch (error) {
                alert("Error de conexión. Verifica tu red y vuelve a intentarlo.");
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
                submitBtn.innerHTML = originalText;
            }
        });
    }
});


// INTERCAMBIO DE CAPTURAS PROJECT
window.changeImage = function(imageId, newSrc, thumbnailElement) {
    const mainImage = document.getElementById(imageId);
    if (!mainImage) return;
    
    mainImage.style.opacity = '0.5';
    setTimeout(() => {
        mainImage.src = newSrc;
        mainImage.style.opacity = '1';
    }, 150);

    const galleryContainer = thumbnailElement.closest('.thumbnail-gallery');
    if (galleryContainer) {
        const allThumbnails = galleryContainer.querySelectorAll('.thumbnail-item');
        allThumbnails.forEach(thumb => thumb.classList.remove('active'));
        thumbnailElement.classList.add('active');
    }
};
/* ==========================================================================
   RENDERIZADO DINAMICO DE PROYECTOS (SUPABASE)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', async () => {
    const projectContainer = document.getElementById('project-container');
    const modalsContainer = document.getElementById('modals-container');
    const loadingEl = document.getElementById('loading-projects');

    if (!projectContainer || !modalsContainer) return;

    // CREDENCIALES
    const supabaseUrl = 'https://imgrqwokfavvadmhcxhg.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImltZ3Jxd29rZmF2dmFkbWhjeGhnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI4MzQxNzMsImV4cCI6MjA5ODQxMDE3M30.u5SgadZoEHL1l1-EiNPP-rp6uRQ8a0Kmx2yL84AfIbo';
    const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

    const techColors = {
        'fa-html5': '#e34f26', 'fa-css3-alt': '#1572b6', 'fa-js': '#f7df1e',
        'fa-react': '#61dafb', 'fa-php': '#777bb4', 'fa-python': '#3776ab',
        'fa-java': '#f89820', 'fa-android': '#3DDC84', 'fa-database': '#cc292b',
        'fa-fire': '#ffca28', 'fa-cloud': '#0ea5e9', 'fa-file-pdf': '#cc292b',
        'fa-bootstrap': '#7952b3', 'fa-chart-pie': '#f2c811'
    };

    try {
        const { data: proyectos, error } = await supabaseClient
            .from('proyectos')
            .select('*')
            .order('orden', { ascending: true });

        if (error) throw error;
        if (loadingEl) loadingEl.style.display = 'none';

        let cardsHTML = '';
        let modalsHTML = '';

        proyectos.forEach((proj, index) => {
            const delayNum = (index % 3) + 1; 
            const delayClass = `delay-${delayNum}${delayNum}`;

            let badgeText = '';
            if (proj.categoria === 'web') badgeText = 'Web';
            else if (proj.categoria === 'corporativo') badgeText = 'Corporativo';
            else if (proj.categoria === 'software') badgeText = 'Software';
            else if (proj.categoria === 'movil') badgeText = 'Móvil / TV';

            const techIconsCard = (proj.tecnologias || []).map(tech => {
                const baseClass = tech.split(' ').pop();
                return `<i class="${tech}" title="${baseClass.replace('fa-','').toUpperCase()}"></i>`;
            }).join('');

            const techIconsModal = (proj.tecnologias || []).map(tech => {
                const baseClass = tech.split(' ').pop();
                const iconColor = techColors[baseClass] || '#ffffff';
                return `<i class="${tech}" style="color:${iconColor};" title="${baseClass.replace('fa-','').toUpperCase()}"></i>`;
            }).join('');

            // --- CONSTRUIR TARJETA ---
            cardsHTML += `
                <div class="col-md-6 col-lg-4 reveal ${delayClass} project-item" data-category="${proj.categoria}">
                    <div class="project-card" data-bs-toggle="modal" data-bs-target="#modal-${proj.id}" style="cursor: pointer;">
                        <span class="project-badge badge-${proj.categoria}">${badgeText}</span>
                        <div class="project-img"><img src="${proj.img_principal}" alt="${proj.titulo}"></div>
                        <div class="project-content">
                            <h3>${proj.titulo}</h3>
                            <p>${proj.descripcion.length > 100 ? proj.descripcion.substring(0, 100) + '...' : proj.descripcion}</p> 
                            <div class="project-tech">
                                ${techIconsCard}
                            </div>
                        </div>
                    </div>
                </div>
            `;

            // --- CONSTRUIR DATOS DEL MODAL ---
            let subtituloFormat = proj.subtitulo;
            if (proj.subtitulo.includes('|')) {
                const parts = proj.subtitulo.split('|');
                subtituloFormat = `${parts[0].trim()} <br><span style="font-weight: 400; font-size: 0.8rem; color: #94a3b8;">${parts[1].trim()}</span>`;
            }

            let thumbnailsHTML = '';
            let mainModalImg = proj.img_principal; 

            if (proj.img_galeria && proj.img_galeria.length > 0) {
                mainModalImg = proj.img_galeria[0]; 
                proj.img_galeria.forEach((imgUrl, idx) => {
                    const isActive = idx === 0 ? 'active' : ''; 
                    thumbnailsHTML += `
                        <div class="thumbnail-item ${isActive}" onclick="changeImage('main-img-${proj.id}', '${imgUrl}', this)">
                            <img src="${imgUrl}" alt="Miniatura ${idx + 1}">
                        </div>
                    `;
                });
            }

            let featuresHTML = '';
            if (proj.caracteristicas && proj.caracteristicas.length > 0) {
                proj.caracteristicas.forEach(feat => {
                    featuresHTML += `<li><i class="${feat.icono}"></i> <div><strong>${feat.titulo}:</strong> ${feat.texto}</div></li>`;
                });
            }

            let linksHTML = '';
            if (proj.link_demo) linksHTML += `<a href="${proj.link_demo}" target="_blank" class="btn-action-main">Visitar Sitio Web</a>`;
            if (proj.link_repo) linksHTML += `<a href="${proj.link_repo}" target="_blank" class="btn-action-icon"><i class="fa-brands fa-github fa-lg"></i></a>`;

            // --- ENSAMBLAR EL MODAL ---
            modalsHTML += `
                <div class="modal fade" id="modal-${proj.id}" tabindex="-1" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered modal-xl">
                        <div class="modal-content modal-split-content">
                            <button type="button" class="btn-close-floating" data-bs-dismiss="modal" aria-label="Cerrar"><i class="fa-solid fa-xmark"></i></button>
                            <div class="row g-0">
                                <div class="col-lg-7 modal-left-col"> 
                                    <img src="${mainModalImg}" alt="${proj.titulo}" class="main-display" id="main-img-${proj.id}">
                                    ${thumbnailsHTML !== '' ? `
                                        <div class="thumbnail-gallery" style="flex-wrap: wrap;">
                                            ${thumbnailsHTML}
                                        </div>
                                        <div class="modal-img-caption">Selecciona una miniatura para explorar.</div>
                                    ` : ''}
                                </div>
                                <div class="col-lg-5 modal-right-col"> 
                                    <h3 class="modal-split-title">${proj.titulo}</h3>
                                    <div class="modal-split-subtitle">${subtituloFormat}</div>
                                    <div class="modal-tech mb-3">${techIconsModal}</div>
                                    <p class="modal-split-desc">${proj.descripcion}</p>
                                    ${featuresHTML !== '' ? `
                                        <h6 class="text-white fw-bold mb-3">Características Clave:</h6>
                                        <ul class="modal-features">${featuresHTML}</ul>
                                    ` : ''}

                                    ${linksHTML !== '' ? `
                                        <div class="modal-bottom-actions">${linksHTML}</div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        projectContainer.innerHTML = cardsHTML;
        modalsContainer.innerHTML = modalsHTML;

        // --- SISTEMA DE FILTROS DINAMICOS ---
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectItems = document.querySelectorAll('.project-item');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                // Filtrar proyectos
                projectItems.forEach(item => {
                    const projectCategory = item.getAttribute('data-category');
                    
                    if (filterValue === 'todos' || filterValue === projectCategory) {
                        item.style.display = 'block'; // Mostrar
                        setTimeout(() => item.classList.add('active'), 50);
                    } else {
                        item.style.display = 'none'; // Ocultar
                        item.classList.remove('active');
                    }
                });
            });
        });

        // REACTIVAR LA ANIMACION DE LA OLA 
        const reveals = document.querySelectorAll('#project-container .reveal');
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if(entry.target.style.display !== 'none') {
                        entry.target.classList.add('active');
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -50px 0px', threshold: 0.15 });
        
        reveals.forEach(r => revealObserver.observe(r));

    } catch (err) {
        console.error("Error:", err);
    }
});