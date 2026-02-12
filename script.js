// Seleciona os elementos
const btnMobile = document.getElementById("btnMobile");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const icon = btnMobile.querySelector("i");

// Função para abrir/fechar o menu
function toggleMenu() {
  const isActive = navMenu.classList.contains("active");

  navMenu.classList.toggle("active");

  // Alterna o ícone entre 'Lista' e 'X' (Fechar)
  if (!isActive) {
    icon.classList.remove("ph-list");
    icon.classList.add("ph-x");
    // Trava a rolagem do corpo quando menu está aberto
    document.body.style.overflow = "hidden";
  } else {
    icon.classList.remove("ph-x");
    icon.classList.add("ph-list");
    // Libera a rolagem
    document.body.style.overflow = "auto";
  }
}

// Adiciona evento de click no botão sanduíche
btnMobile.addEventListener("click", toggleMenu);

// Fecha o menu automaticamente ao clicar em qualquer link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navMenu.classList.contains("active")) {
      toggleMenu();
    }
  });
});
/* --- LÓGICA DO BOTÃO VOLTAR AO TOPO --- */
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  // Se rolar mais de 300px para baixo, mostra o botão
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});
