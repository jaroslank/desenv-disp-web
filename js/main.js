document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Menu Mobile (UI Funcionalidade 1)
    const menuToggle = document.querySelector(".menu-toggle");
    const siteNav = document.querySelector(".site-nav");

    if (menuToggle && siteNav) {
        menuToggle.addEventListener("click", () => {
            siteNav.classList.toggle("active");
            const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        });
    }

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
    if (formContato) {
        formContato.addEventListener("submit", function(event) {
            event.preventDefault();
            
            const btn = this.querySelector('.btn-buy');
            const originalText = btn.innerText;
            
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
    }

    // 4. Modal de detalhes dos vinis clássicos
    const productModalShell = document.querySelector("[data-product-modal-shell]");
    if (productModalShell) {
        const modalDialog = productModalShell.querySelector(".product-modal__dialog");
        const modalImage = productModalShell.querySelector(".product-modal__media img");
        const modalTitle = productModalShell.querySelector("#product-modal-title");
        const modalPrice = productModalShell.querySelector("[data-product-modal-price]");
        const modalDescription = productModalShell.querySelector("[data-product-modal-description]");
        const modalMeta = productModalShell.querySelector("[data-product-modal-meta]");
        const modalTriggers = document.querySelectorAll("[data-product-modal]");

        const productDetails = {
            "abbey-road": {
                title: "The Beatles - Abbey Road (Remaster)",
                price: "R$ 249,90",
                image: "img/abbey-road-vynil.webp",
                alt: "The Beatles - Abbey Road",
                description: "Edição remasterizada de um dos discos mais importantes da história do rock, com prensagem de alta qualidade e acabamento de colecionador.",
                meta: ["Formato: LP e CD", "Lançamento clássico", "Prensagem premium"]
            },
            "led-iv": {
                title: "Led Zeppelin - IV (Prensagem UK)",
                price: "R$ 450,00",
                image: "img/led-iv-vynil.webp",
                alt: "Led Zeppelin IV",
                description: "Prensagem britânica do disco que consolidou a sonoridade pesada e atemporal do Led Zeppelin, ideal para acervo de quem procura raridade.",
                meta: ["Formato: LP", "Prensagem UK", "Item de coleção"]
            },
            "crimson-king": {
                title: "King Crimson - In the Court of the Crimson King",
                price: "R$ 399,90",
                image: "img/in-thecourt-vynil.webp",
                alt: "King Crimson - In the Court of the Crimson King",
                description: "Um clássico absoluto do rock progressivo, com arte marcante e sonoridade que segue influenciando gerações.",
                meta: ["Formato: LP", "Rock progressivo", "Edição para colecionador"]
            },
            "sgt-pepper": {
                title: "The Beatles - Sgt. Pepper's Deluxe",
                price: "R$ 429,90",
                image: "img/disco-beatles.webp",
                alt: "The Beatles - Sgt. Pepper's Deluxe",
                description: "Versão deluxe com acabamento especial para fãs dos Beatles que querem um destaque visual e sonoro na coleção.",
                meta: ["Formato: LP", "Deluxe edition", "Visual icônico"]
            }
        };

        const closeModal = () => {
            productModalShell.hidden = true;
            document.body.style.overflow = "";
        };

        const openModal = (productKey) => {
            const product = productDetails[productKey];
            if (!product) {
                return;
            }

            modalImage.src = product.image;
            modalImage.alt = product.alt;
            modalTitle.textContent = product.title;
            modalPrice.textContent = product.price;
            modalDescription.textContent = product.description;
            modalMeta.innerHTML = product.meta.map(item => `<li>${item}</li>`).join("");

            productModalShell.hidden = false;
            document.body.style.overflow = "hidden";
            modalDialog.focus({ preventScroll: true });
        };

        modalTriggers.forEach(trigger => {
            trigger.addEventListener("click", () => {
                openModal(trigger.dataset.productModal);
            });
        });

        productModalShell.querySelectorAll("[data-product-modal-close]").forEach(closeButton => {
            closeButton.addEventListener("click", closeModal);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && !productModalShell.hidden) {
                closeModal();
            }
        });
    }

    // 5. Carrinho de compras responsivo
    const cartRoot = document.querySelector("[data-cart-page]");
    if (cartRoot) {
        const currency = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        let cartItems = Array.from(document.querySelectorAll("[data-cart-item]"));
        const subtotalElement = document.querySelector("[data-cart-subtotal]");
        const shippingElement = document.querySelector("[data-cart-shipping]");
        const totalElement = document.querySelector("[data-cart-total]");
        const shippingBase = Number(shippingElement?.dataset.value || 24.9);

        const updateCart = () => {
            const visibleItems = cartItems.filter(item => !item.hidden);
            let subtotal = 0;

            visibleItems.forEach(item => {
                const quantityElement = item.querySelector("[data-quantity-value]");
                const lineTotalElement = item.querySelector("[data-line-total]");
                const unitPrice = Number(item.dataset.unitPrice || 0);
                const quantity = Number(quantityElement?.textContent || 1);
                const lineTotal = unitPrice * quantity;

                subtotal += lineTotal;

                if (lineTotalElement) {
                    lineTotalElement.textContent = currency.format(lineTotal);
                }
            });

            const shipping = subtotal > 300 || visibleItems.length === 0 ? 0 : shippingBase;
            const total = subtotal + shipping;

            if (subtotalElement) {
                subtotalElement.textContent = currency.format(subtotal);
            }

            if (shippingElement) {
                shippingElement.textContent = shipping === 0 ? "Grátis" : currency.format(shipping);
            }

            if (totalElement) {
                totalElement.textContent = currency.format(total);
            }
        };

        cartItems.forEach(item => {
            item.querySelectorAll("[data-qty-action]").forEach(button => {
                button.addEventListener("click", () => {
                    const quantityElement = item.querySelector("[data-quantity-value]");
                    if (!quantityElement) {
                        return;
                    }

                    const action = button.dataset.qtyAction;
                    const currentQuantity = Number(quantityElement.textContent || 1);
                    const nextQuantity = action === "increase"
                        ? currentQuantity + 1
                        : Math.max(1, currentQuantity - 1);

                    quantityElement.textContent = String(nextQuantity);
                    updateCart();
                });
            });

            const removeButton = item.querySelector("[data-remove-item]");
            if (removeButton) {
                removeButton.addEventListener("click", () => {
                    item.remove();
                    cartItems = cartItems.filter(currentItem => currentItem !== item);
                    updateCart();
                });
            }
        });

        updateCart();
    }
});

// Inicialização das Bibliotecas JQuery
if (window.jQuery) {
    $(document).ready(function(){
        
        // 4. Slick Carousel para a Seção Hero
        if ($('.hero-slider').length) {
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
        }

        // 5. JQuery Mask para o Input de Telefone (WhatsApp) no form de 8 elementos
        if ($('#telefone').length && $.fn.mask) {
            $('#telefone').mask('(00) 00000-0000');
        }

        // Fancybox inicializa sozinho através do atributo data-fancybox="gallery" no HTML
    });
}