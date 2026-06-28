const botaoMenu = document.getElementById('botao-menu');
const menu = document.getElementById('menu-principal');
const botaoTema = document.getElementById('botao-tema');
const formulario = document.getElementById('formulario-contato');
const mensagemSucesso = document.getElementById('mensagem-sucesso');
const cabecalho = document.getElementById('cabecalho');
const cursorGlow = document.querySelector('.cursor-glow');
const particulas = document.getElementById('particulas');
const anoAtual = document.getElementById('ano-atual');

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

if (botaoMenu && menu) {
    botaoMenu.addEventListener('click', () => {
        const menuAberto = menu.classList.toggle('aberto');
        botaoMenu.setAttribute('aria-expanded', String(menuAberto));
    });

    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menu.classList.remove('aberto');
            botaoMenu.setAttribute('aria-expanded', 'false');
        });
    });
}

const temaSalvo = localStorage.getItem('temaPortfolio');

if (temaSalvo === 'claro') {
    document.body.classList.add('tema-claro');
}

atualizarTextoTema();

if (botaoTema) {
    botaoTema.addEventListener('click', () => {
        document.body.classList.toggle('tema-claro');

        const temaAtual = document.body.classList.contains('tema-claro') ? 'claro' : 'escuro';
        localStorage.setItem('temaPortfolio', temaAtual);

        atualizarTextoTema();
    });
}

function atualizarTextoTema() {
    if (!botaoTema) return;

    const temaClaroAtivo = document.body.classList.contains('tema-claro');
    botaoTema.textContent = temaClaroAtivo ? 'Modo escuro' : 'Modo claro';
}

if (formulario && mensagemSucesso) {
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        limparErros();

        let possuiErro = false;

        if (nome.length < 2) {
            mostrarErro('erro-nome', 'Informe um nome válido.');
            possuiErro = true;
        }

        if (!emailValido) {
            mostrarErro('erro-email', 'Informe um e-mail válido. Exemplo: usuario@dominio.com');
            possuiErro = true;
        }

        if (mensagem.length < 10) {
            mostrarErro('erro-mensagem', 'Digite uma mensagem com pelo menos 10 caracteres.');
            possuiErro = true;
        }

        if (possuiErro) {
            mensagemSucesso.textContent = '';
            return;
        }

        formulario.reset();
        mensagemSucesso.textContent = 'Mensagem enviada com sucesso!';
    });
}

function mostrarErro(idElemento, texto) {
    const elemento = document.getElementById(idElemento);

    if (elemento) {
        elemento.textContent = texto;
    }
}

function limparErros() {
    document.querySelectorAll('.erro').forEach((elemento) => {
        elemento.textContent = '';
    });
}

const secoes = document.querySelectorAll('main section[id]');
const linksMenu = menu ? menu.querySelectorAll('a[href^="#"]') : [];

function atualizarLinkAtivo() {
    let secaoAtual = '';

    secoes.forEach((secao) => {
        const topo = secao.offsetTop - 190;

        if (window.scrollY >= topo) {
            secaoAtual = secao.getAttribute('id');
        }
    });

    linksMenu.forEach((link) => {
        link.classList.toggle('ativo', link.getAttribute('href') === `#${secaoAtual}`);
    });
}

window.addEventListener('scroll', () => {
    atualizarLinkAtivo();

    if (cabecalho) {
        cabecalho.classList.toggle('scrolled', window.scrollY > 24);
    }
});

atualizarLinkAtivo();

const elementosReveal = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
    (entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
            }
        });
    },
    {
        threshold: 0.16
    }
);

elementosReveal.forEach((elemento) => {
    observer.observe(elemento);
});

document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (evento) => {
        const rect = card.getBoundingClientRect();
        const x = evento.clientX - rect.left;
        const y = evento.clientY - rect.top;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
    });
});

document.querySelectorAll('.botao, .botao-tema').forEach((botao) => {
    botao.addEventListener('click', (evento) => {
        const rect = botao.getBoundingClientRect();
        const ripple = document.createElement('span');

        ripple.className = 'ripple';
        ripple.style.left = `${evento.clientX - rect.left}px`;
        ripple.style.top = `${evento.clientY - rect.top}px`;

        botao.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 700);
    });
});

document.querySelectorAll('.tilt').forEach((elemento) => {
    elemento.addEventListener('mousemove', (evento) => {
        const rect = elemento.getBoundingClientRect();
        const x = evento.clientX - rect.left;
        const y = evento.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -8;
        const rotateY = ((x / rect.width) - 0.5) * 8;

        elemento.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    elemento.addEventListener('mouseleave', () => {
        elemento.style.transform = '';
    });
});

document.addEventListener('mousemove', (evento) => {
    if (!cursorGlow) return;

    cursorGlow.style.left = `${evento.clientX}px`;
    cursorGlow.style.top = `${evento.clientY}px`;
});

function criarParticulas() {
    if (!particulas) return;

    const total = window.innerWidth < 768 ? 24 : 48;

    for (let i = 0; i < total; i++) {
        const particula = document.createElement('span');

        particula.className = 'particula';

        const tamanho = 2 + Math.random() * 4;

        particula.style.width = `${tamanho}px`;
        particula.style.height = `${tamanho}px`;
        particula.style.left = `${Math.random() * 100}%`;
        particula.style.animationDuration = `${8 + Math.random() * 12}s`;
        particula.style.animationDelay = `${Math.random() * 8}s`;
        particula.style.opacity = `${0.25 + Math.random() * 0.6}`;

        particulas.appendChild(particula);
    }
}

criarParticulas();