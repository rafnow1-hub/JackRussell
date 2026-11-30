/* javascript for ayra.html */
const numberOfPhotos = 50;
let currentPhoto = 1;
let lastFocusedElement = null;
    /* GENEROWANIE GALERII */
    function createGallery() {
        const gallery = document.getElementById('gallery');
        for (let i = 1; i <= numberOfPhotos; i++) {
            const item = document.createElement('button');
            item.className = 'gallery-item';
            item.type = 'button';
            item.setAttribute(
                'aria-label',
                'Otwórz zdjęcie Ayry ' + i
            );
            const image = document.createElement('img');
            image.src = 'media/' + i + '.jpeg'; // new folder
            image.alt = 'Ayra - zdjęcie ' + i;
            image.loading = 'lazy';
            item.appendChild(image);
            item.addEventListener(
                'click',
                () => openLightbox(i)
            );
            gallery.appendChild(item);
        }
    }
    /* ANIMACJA GALERII */
    function setupGalleryAnimation() {
        const galleryItems =
            document.querySelectorAll(
                '.gallery-item'
            );
        /*
         * Jeżeli użytkownik ograniczył animacje
         * w systemie, pokazujemy zdjęcia od razu.
         */
        if (
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) {
            galleryItems.forEach(item => {
                item.classList.add('visible');
            });
            return;
        }
        /*
         * IntersectionObserver wykrywa moment,
         * w którym zdjęcie pojawia się na ekranie.
         */
        const observer =
            new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const item =
                                entry.target;
                            const index =
                                Array.from(
                                    galleryItems
                                ).indexOf(item);
                            /*
                             * Kolejne zdjęcia pojawiają
                             * się z delikatnym opóźnieniem.
                             */
                            setTimeout(
                                () => {
                                    item.classList.add(
                                        'visible'
                                    );
                                },
                                (index % 8) * 80
                            );
                            observer.unobserve(
                                item
                            );
                        }
                    });
                },
                {
                    threshold: 0.1
                }
            );
        galleryItems.forEach(item => {
            observer.observe(item);
        });
    }
    /* LIGHTBOX */
    function openLightbox(photoNumber) {
        currentPhoto = photoNumber;
        lastFocusedElement = document.activeElement;
        updateLightbox();
        const lightbox =
            document.getElementById(
                'lightbox'
            );
        lightbox.classList.add(
            'open'
        );
        lightbox.setAttribute(
            'aria-hidden',
            'false'
        );
        document.body.style.overflow =
            'hidden';
        lightbox
            .querySelector(
                '.lightbox-close'
            )
            .focus();
    }
    function closeLightbox() {
        const lightbox =
            document.getElementById(
                'lightbox'
            );
        lightbox.classList.remove(
            'open'
        );
        lightbox.setAttribute(
            'aria-hidden',
            'true'
        );
        document.body.style.overflow =
            '';
        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }
    function nextPhoto() {
        currentPhoto =
            currentPhoto >= numberOfPhotos
                ? 1
                : currentPhoto + 1;
        updateLightbox();
    }
    function previousPhoto() {
        currentPhoto =
            currentPhoto <= 1
                ? numberOfPhotos
                : currentPhoto - 1;
        updateLightbox();
    }
    function updateLightbox() {
        document
            .getElementById(
                'lightbox-image'
            )
            .src = 'media/' + 
            currentPhoto + '.jpeg';
        document
            .getElementById(
                'lightbox-counter'
            )
            .textContent =
            currentPhoto +
            ' / ' +
            numberOfPhotos;
    }
    /* KLAWIATURA */
    document.addEventListener(
        'keydown',
        event => {
            const lightbox =
                document.getElementById(
                    'lightbox'
                );
            if (
                !lightbox.classList.contains(
                    'open'
                )
            ) {
                return;
            }
            if (event.key === 'Escape') {
                closeLightbox();
            }
            if (event.key === 'ArrowRight') {
                nextPhoto();
            }
            if (event.key === 'ArrowLeft') {
                previousPhoto();
            }
        }
    );
    /* KLIKNIĘCIE TŁA */
    document
        .getElementById('lightbox')
        .addEventListener(
            'click',
            function (event) {
                if (event.target === this) {
                    closeLightbox();
                }
            }
        );
    /* ZMIANA JĘZYKA */
    function setLanguage(language) {
        document
            .querySelectorAll(
                '[data-pl][data-en]'
            )
            .forEach(element => {

                element.innerHTML =
                    element.dataset[
                        language
                    ];
            });
        document.documentElement.lang = language;
        document.title =
            language === 'pl'
                ? 'Ayra – Jack Russell Terrier'
                : 'Meet Ayra – Jack Russell Terrier';
        document
            .getElementById('btn-pl')
            .classList.toggle(
                'active',
                language === 'pl'
            );
        document
            .getElementById('btn-en')
            .classList.toggle(
                'active',
                language === 'en'
            );
        document
            .getElementById('btn-pl')
            .setAttribute(
                'aria-pressed',
                language === 'pl'
            );
        document
            .getElementById('btn-en')
            .setAttribute(
                'aria-pressed',
                language === 'en'
            );
        document
            .querySelector(
                '.lightbox-close'
            )
            .setAttribute(
                'aria-label',
                language === 'pl'
                    ? 'Zamknij'
                    : 'Close'
            );
        document
            .querySelector(
                '.lightbox-prev'
            )
            .setAttribute(
                'aria-label',
                language === 'pl'
                    ? 'Poprzednie zdjęcie'
                    : 'Previous photo'
            );
        document
            .querySelector(
                '.lightbox-next'
            )
            .setAttribute(
                'aria-label',
                language === 'pl'
                    ? 'Następne zdjęcie'
                    : 'Next photo'
            );
        document
            .querySelectorAll(
                '.gallery-item'
            )
            .forEach(
                (item, index) => {
                    item.setAttribute(
                        'aria-label',
                        language === 'pl'
                            ? 'Otwórz zdjęcie Ayry ' +
                              (index + 1)
                            : 'Open Ayra photo ' +
                              (index + 1)
                    );
                }
            );
        localStorage.setItem(
            'language',
            language
        );
    }
    /* START STRONY */
    createGallery();
    setupGalleryAnimation();
    setupContentAnimations();
    const savedLanguage =
        localStorage.getItem(
            'language'
        );
    setLanguage(
        savedLanguage === 'en'
            ? 'en'
            : 'pl'
    );
/* Video */
        function openVideoModal() {
            const modal = document.getElementById('video-modal');
            const player = document.getElementById('modal-video-player');
            modal.classList.add('open');
            player.play();
        }
        function closeVideoModal(event) {
            // Zamyka tylko po kliknięciu w tło lub przycisk X (nie w sam film)
            if (event && event.target.id === 'modal-video-player') return;
            const modal = document.getElementById('video-modal');
            const player = document.getElementById('modal-video-player');
            player.pause();
            player.currentTime = 0;
            modal.classList.remove('open');
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeVideoModal();
            }
        });
  /* ANIMACJE ELEMENTÓW STRONY */

function setupContentAnimations() {

    const animatedElements =
        document.querySelectorAll(
            '.ayra-fact, .trait, .story-card, .ayra-rating, .ayra-verdict'
        );


    if (
        window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    ) {

        animatedElements.forEach(element => {
            element.classList.add('visible');
        });

        return;
    }


    animatedElements.forEach(element => {
        element.classList.add('reveal');
    });


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    const element =
                        entry.target;


                    let siblings = [];


                    if (
                        element.classList.contains('ayra-fact')
                    ) {

                        siblings =
                            [...document.querySelectorAll('.ayra-fact')];

                    } else if (
                        element.classList.contains('trait')
                    ) {

                        siblings =
                            [...document.querySelectorAll('.trait')];

                    } else if (
                        element.classList.contains('story-card')
                    ) {

                        siblings =
                            [...document.querySelectorAll('.story-card')];

                    } else if (
                        element.classList.contains('ayra-rating')
                    ) {

                        siblings =
                            [...document.querySelectorAll('.ayra-rating')];

                    }


                    const index =
                        siblings.indexOf(element);


                    const delay =
                        index >= 0
                            ? (index % 4) * 90
                            : 0;


                    setTimeout(() => {

                        element.classList.add('visible');

                    }, delay);


                    observer.unobserve(element);

                });

            },
            {
                threshold: 0.12
            }
        );


    animatedElements.forEach(element => {

        observer.observe(element);

    });

}
function openStoryPhoto(fileName) {

    const lightbox =
        document.getElementById('lightbox');

    const image =
        document.getElementById('lightbox-image');

    const counter =
        document.getElementById('lightbox-counter');

    image.src = fileName;
    image.alt = 'Ayra - Terier na misji';

    counter.style.display = 'none';

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';
}
