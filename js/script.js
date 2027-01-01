/* =========================================================
   STEIDL DEV - Comportamentos do site
   1. Menu do celular
   2. Cabeçalho que muda ao rolar
   3. Link do menu destacado conforme a seção
   4. Animação de entrada ao rolar
   5. Formulário que abre o WhatsApp
   6. Ano do rodapé
   7. Página 404: mostra o endereço que não existe
========================================================= */

// Número do WhatsApp (com código do país e DDD, sem símbolos)
const WHATSAPP = "5511956374467";

/* ---------- 1. Menu do celular ---------- */
const hamburger = document.querySelector("#hamburger");
const navLinks = document.querySelector("#navLinks");

function setMenu(open) {
    navLinks.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

hamburger.addEventListener("click", () => {
    setMenu(hamburger.getAttribute("aria-expanded") !== "true");
});

// Fecha o menu ao escolher um link
navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
});

// Fecha com a tecla Esc
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && hamburger.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        hamburger.focus();
    }
});

// Ao aumentar a tela, volta o menu ao normal
window.matchMedia("(min-width: 900px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
});

/* ---------- 2. Cabeçalho ao rolar ---------- */
const header = document.querySelector("#header");

function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 20);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* ---------- 3. Link atual do menu ---------- */
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-cta)');

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((link) => {
                link.classList.toggle("current", link.getAttribute("href") === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach((section) => sectionObserver.observe(section));

    /* ---------- 4. Animação de entrada ---------- */
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
} else {
    // Navegador antigo: mostra tudo sem animação
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

/* ---------- 5. Formulário -> WhatsApp ---------- */
const form = document.querySelector("#contactForm");
const formError = document.querySelector("#formError");

if (form) form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = form.nome.value.trim();
    const tipo = form.tipo.value;
    const mensagem = form.mensagem.value.trim();

    if (!nome) {
        formError.hidden = false;
        form.nome.focus();
        return;
    }
    formError.hidden = true;

    const linhas = [
        `Olá Lucas, tudo bem? Meu nome é ${nome}.`,
        "",
        "Gostaria de solicitar um orçamento.",
        `Tipo de site: ${tipo}`,
    ];
    if (mensagem) linhas.push(`Sobre o projeto: ${mensagem}`);

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join("\n"))}`;
    window.open(url, "_blank", "noopener");
});

/* ---------- 6. Ano do rodapé ---------- */
const ano = document.querySelector("#ano");
if (ano) ano.textContent = new Date().getFullYear();

/* ---------- 7. Página 404 ---------- */
const caminho = document.querySelector("#caminho");
if (caminho) {
    caminho.textContent = location.pathname; // textContent evita injetar HTML
    caminho.hidden = false;
}
