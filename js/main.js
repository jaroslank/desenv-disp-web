document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Menu Mobile (UI Funcionalidade 1)
    const menuToggle = document.querySelector(".menu-toggle");
    const siteNav = document.querySelector(".site-nav");

    menuToggle.addEventListener("click", () => {
        siteNav.classList.toggle("active");
        let isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", !isExpanded);
    });

    // 2. Accordion na seção Sobre (UI Funcionalidade 2)
    const acc = document.getElementsByClassName("accordion-btn");
    for (let i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function() {
            this.classList.toggle("active");
            let panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            } 
        });
    }

    // Interação de Seleção de Formato/Tamanho (UI/UX)
    const formatBtns = document.querySelectorAll('.format-btn');
    formatBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove a seleção dos irmãos
            let siblings = this.parentElement.querySelectorAll('.format-btn');
            siblings.forEach(s => s.classList.remove('selected'));
            // Adiciona a este
            this.classList.add('selected');
        });
    });

    // 3. Interação do Formulário com 8 Elementos
    const formContato = document.getElementById("form-contato");
    formContato.addEventListener("submit", function(event) {
        event.preventDefault();
        
        let btn = this.querySelector('.btn-buy');
        let originalText = btn.innerText;
        
        btn.innerText = "ENVIANDO...";
        btn.style.opacity = "0.7";

        // Simulação de delay de envio
        setTimeout(() => {
            alert("Mensagem enviada com sucesso para a garagem da Brasa!");
            formContato.reset();
            btn.innerText = originalText;
            btn.style.opacity = "1";
        }, 1500);
    });
});

// Inicialização das Bibliotecas JQuery
$(document).ready(function(){
    
    // 4. Slick Carousel para a Seção Hero
    $('.hero-slider').slick({
        dots: false,
        infinite: true,
        speed: 800,
        fade: true,
        cssEase: 'linear',
        autoplay: true,
        autoplaySpeed: 4000,
        arrows: false
    });

    // 5. JQuery Mask para o Input de Telefone (WhatsApp) no form de 8 elementos
    $('#telefone').mask('(00) 00000-0000');

    // Fancybox inicializa sozinho através do atributo data-fancybox="gallery" no HTML
});