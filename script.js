
// ========================================
// MENU RESPONSIVO E NAVEGAÇÃO
// ========================================

const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');

if (toggle && menu) {

    const links = [...menu.querySelectorAll('a')];
    const menuIcon = toggle.querySelector('span');
    const mobile = window.matchMedia('(width < 768px)');

    document.documentElement.classList.add('js');


    // ========================================
    // ABRIR E FECHAR O MENU
    // ========================================

    function setMenu(open) {

        menu.classList.toggle('is-open', open);

        toggle.setAttribute(
            'aria-expanded',
            String(open)
        );

        toggle.setAttribute(
            'aria-label',
            open ? 'Fechar menu' : 'Abrir menu'
        );

        if (menuIcon) {

            menuIcon.textContent = open ? '×' : '☰';

        }

    }


    // ========================================
    // DESTACAR A OPÇÃO SELECIONADA
    // ========================================

    function selectLink() {

        links.forEach(link => {

            if (link.hash === window.location.hash) {

                link.setAttribute(
                    'aria-current',
                    'location'
                );

            } else {

                link.removeAttribute('aria-current');

            }

        });

    }


    // ========================================
    // CLIQUE NO BOTÃO HAMBÚRGUER
    // ========================================

    toggle.addEventListener('click', () => {

        const isOpen = menu.classList.contains('is-open');

        setMenu(!isOpen);

    });


    // ========================================
    // FECHAR AO SELECIONAR UMA OPÇÃO
    // ========================================

    links.forEach(link => {

        link.addEventListener('click', () => {

            setMenu(false);

        });

    });


    // ========================================
    // ATUALIZAR A OPÇÃO SELECIONADA
    // ========================================

    window.addEventListener('hashchange', selectLink);


    // ========================================
    // FECHAR AO CLICAR FORA DO MENU
    // ========================================

    document.addEventListener('click', event => {

        if (
            menu.classList.contains('is-open') &&
            !menu.contains(event.target) &&
            !toggle.contains(event.target)
        ) {

            setMenu(false);

        }

    });


    // ========================================
    // FECHAR AO PRESSIONAR ESC
    // ========================================

    document.addEventListener('keydown', event => {

        if (
            event.key === 'Escape' &&
            menu.classList.contains('is-open')
        ) {

            setMenu(false);

            toggle.focus();

        }

    });


    // ========================================
    // FECHAR AO MUDAR O FORMATO DA TELA
    // ========================================

    mobile.addEventListener('change', () => {

        setMenu(false);

    });


    // ========================================
    // INICIALIZAÇÃO
    // ========================================

    setMenu(false);

    selectLink();

}
