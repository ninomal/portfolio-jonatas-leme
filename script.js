// 1. Interação Simples: Menu Responsivo para Dispositivos Móveis
const menuBtn = document.getElementById('menu-btn');
const navMenu = document.getElementById('nav-menu');

menuBtn.addEventListener('click', () => {
    // Alterna a classe 'active' para mostrar ou esconder o menu no celular
    navMenu.classList.toggle('active');
});

// Esconde o menu mobile ao clicar em um link (melhora a experiência em Single Page)
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
        }
    });
});

// 2. Validação e Simulação de Envio do Formulário de Contato
const formContato = document.getElementById('form-contato');

formContato.addEventListener('submit', function(event) {
    // Previne o comportamento padrão de recarregar a página ao enviar
    event.preventDefault();

    // Captura os valores dos campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação de campos vazios
    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos antes de enviar.');
        return; // Interrompe a execução
    }

    // Validação de formato de e-mail usando Expressão Regular (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um endereço de e-mail válido (exemplo: usuario@dominio.com).');
        return;
    }

    // Se passou por todas as validações, simula o envio com sucesso
    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Entrarei em contato em breve.`);
    
    // Limpa os campos do formulário após o envio
    formContato.reset();
});