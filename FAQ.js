function setLanguage(language) {

    const elements =
        document.querySelectorAll(
            '[data-pl][data-en]'
        );


    elements.forEach(element => {

        element.innerHTML =
            element.dataset[language];

    });


    /* JĘZYK DOKUMENTU */

    document.documentElement.lang =
        language;


    /* TYTUŁ STRONY */

    document.title =
        language === 'pl'

            ? 'Jack Russell Terrier FAQ – pytania i odpowiedzi | Jack Russell Funs'

            : 'Jack Russell Terrier FAQ – Questions and Answers | Jack Russell Funs';


    /* PRZYCISKI PL / EN */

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


    /* DOSTĘPNOŚĆ */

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


    /* ZAPAMIĘTANIE JĘZYKA */

    localStorage.setItem(
        'language',
        language
    );

}


/* START STRONY */

const savedLanguage =
    localStorage.getItem(
        'language'
    );


setLanguage(
    savedLanguage === 'en'
        ? 'en'
        : 'pl'
);
