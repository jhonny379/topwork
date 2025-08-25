document.addEventListener('DOMContentLoaded', function() {
    // Formulário de contratação
    const hiringForm = document.getElementById('hiring-form');
    if (hiringForm) {
        hiringForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateHiringForm()) {
                // Obter o nome do candidato para passar para a página de confirmação
                const nome = document.getElementById('nome').value;
                // Redirecionar para a página de confirmação
                window.location.href = `confirmation.html?nome=${encodeURIComponent(nome)}`;
            }
        });
    }

    // Formulário de contato
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateContactForm()) {
                showAlert('Sua mensagem foi enviada com sucesso! Responderemos em breve.', 'success');
                contactForm.reset();
            }
        });
    }

    // Formulário de newsletter
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (validateEmail(emailInput.value)) {
                showAlert('Você foi inscrito na nossa newsletter!', 'success');
                newsletterForm.reset();
            } else {
                showAlert('Por favor, insira um email válido.', 'error');
            }
        });
    }

    // Máscaras para campos
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function() {
            this.value = formatCPF(this.value);
        });
    }

    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function() {
            this.value = formatTelefone(this.value);
        });
    }

    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function() {
            this.value = formatCEP(this.value);
        });
    }

    // Navegação suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animação de scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
});

// Validação do formulário de contratação
function validateHiringForm() {
    // Campos obrigatórios
    const requiredFields = [
        'nome', 'cpf', 'rg', 'data-nascimento', 'nacionalidade', 'estado-civil',
        'telefone', 'email', 'endereco', 'cidade', 'estado', 'cep',
        'cnh', 'categoria-cnh', 'validade-cnh', 'experiencia', 'experiencia-detalhes'
    ];

    // Verificar campos obrigatórios
    for (const field of requiredFields) {
        const input = document.getElementById(field);
        if (!input || !input.value.trim()) {
            showAlert(`Por favor, preencha o campo ${getFieldLabel(field)}.`, 'error');
            input.focus();
            return false;
        }
    }

    // Verificar email
    const email = document.getElementById('email');
    if (!validateEmail(email.value)) {
        showAlert('Por favor, insira um email válido.', 'error');
        email.focus();
        return false;
    }

    // Verificar CPF
    const cpf = document.getElementById('cpf');
    if (!validateCPF(cpf.value)) {
        showAlert('Por favor, insira um CPF válido.', 'error');
        cpf.focus();
        return false;
    }

    // Verificar uploads
    const cnhUpload = document.getElementById('upload-cnh');
    const comprovanteUpload = document.getElementById('upload-comprovante');
    
    if (!cnhUpload.files || cnhUpload.files.length === 0) {
        showAlert('Por favor, faça o upload da sua CNH.', 'error');
        return false;
    }
    
    if (!comprovanteUpload.files || comprovanteUpload.files.length === 0) {
        showAlert('Por favor, faça o upload do seu comprovante de residência.', 'error');
        return false;
    }

    // Verificar aceitação dos termos
    const termos = document.getElementById('aceite-termos');
    if (!termos.checked) {
        showAlert('Você precisa aceitar os termos e condições para prosseguir.', 'error');
        return false;
    }

    // Verificar se pelo menos um tipo de veículo foi selecionado
    const tiposVeiculo = document.querySelectorAll('input[name="tipo-veiculo"]:checked');
    if (tiposVeiculo.length === 0) {
        showAlert('Por favor, selecione pelo menos um tipo de veículo que você tem experiência.', 'error');
        return false;
    }

    return true;
}

// Validação do formulário de contato
function validateContactForm() {
    const nome = document.getElementById('contact-nome');
    const email = document.getElementById('contact-email');
    const assunto = document.getElementById('contact-assunto');
    const mensagem = document.getElementById('contact-mensagem');

    if (!nome.value.trim()) {
        showAlert('Por favor, insira seu nome.', 'error');
        nome.focus();
        return false;
    }

    if (!validateEmail(email.value)) {
        showAlert('Por favor, insira um email válido.', 'error');
        email.focus();
        return false;
    }

    if (!assunto.value.trim()) {
        showAlert('Por favor, insira o assunto da mensagem.', 'error');
        assunto.focus();
        return false;
    }

    if (!mensagem.value.trim()) {
        showAlert('Por favor, insira sua mensagem.', 'error');
        mensagem.focus();
        return false;
    }

    return true;
}

// Validação de email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validação de CPF
function validateCPF(cpf) {
    cpf = cpf.replace(/[^\d]/g, '');
    
    if (cpf.length !== 11) return false;
    
    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1+$/.test(cpf)) return false;
    
    // Validação do primeiro dígito verificador
    let sum = 0;
    for (let i = 0; i < 9; i++) {
        sum += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let remainder = sum % 11;
    let digit = remainder < 2 ? 0 : 11 - remainder;
    
    if (parseInt(cpf.charAt(9)) !== digit) return false;
    
    // Validação do segundo dígito verificador
    sum = 0;
    for (let i = 0; i < 10; i++) {
        sum += parseInt(cpf.charAt(i)) * (11 - i);
    }
    remainder = sum % 11;
    digit = remainder < 2 ? 0 : 11 - remainder;
    
    if (parseInt(cpf.charAt(10)) !== digit) return false;
    
    return true;
}

// Formatação de CPF
function formatCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    cpf = cpf.replace(/([\d]{3})([\d]{3})([\d]{3})([\d]{2})/, '$1.$2.$3-$4');
    return cpf.substring(0, 14);
}

// Formatação de telefone
function formatTelefone(telefone) {
    telefone = telefone.replace(/\D/g, '');
    if (telefone.length > 10) {
        telefone = telefone.replace(/([\d]{2})([\d]{5})([\d]{4})/, '($1) $2-$3');
    } else {
        telefone = telefone.replace(/([\d]{2})([\d]{4})([\d]{4})/, '($1) $2-$3');
    }
    return telefone.substring(0, 15);
}

// Formatação de CEP
function formatCEP(cep) {
    cep = cep.replace(/\D/g, '');
    cep = cep.replace(/([\d]{5})([\d]{3})/, '$1-$2');
    return cep.substring(0, 9);
}

// Obter label do campo
function getFieldLabel(fieldId) {
    const labelElement = document.querySelector(`label[for="${fieldId}"]`);
    return labelElement ? labelElement.textContent.replace('*', '').trim() : fieldId;
}

// Exibir alerta
function showAlert(message, type) {
    // Remover alertas existentes
    const existingAlerts = document.querySelectorAll('.alert');
    existingAlerts.forEach(alert => alert.remove());

    // Criar novo alerta
    const alertElement = document.createElement('div');
    alertElement.className = `alert alert-${type}`;
    alertElement.innerHTML = `
        <div class="alert-content">
            <span>${message}</span>
            <button class="alert-close">&times;</button>
        </div>
    `;

    // Adicionar estilos inline para o alerta
    alertElement.style.position = 'fixed';
    alertElement.style.top = '20px';
    alertElement.style.left = '50%';
    alertElement.style.transform = 'translateX(-50%)';
    alertElement.style.zIndex = '9999';
    alertElement.style.padding = '15px 20px';
    alertElement.style.borderRadius = '5px';
    alertElement.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    alertElement.style.display = 'flex';
    alertElement.style.alignItems = 'center';
    alertElement.style.justifyContent = 'space-between';
    alertElement.style.minWidth = '300px';
    alertElement.style.maxWidth = '500px';
    
    if (type === 'success') {
        alertElement.style.backgroundColor = '#d4edda';
        alertElement.style.color = '#155724';
        alertElement.style.borderLeft = '4px solid #28a745';
    } else if (type === 'error') {
        alertElement.style.backgroundColor = '#f8d7da';
        alertElement.style.color = '#721c24';
        alertElement.style.borderLeft = '4px solid #dc3545';
    }

    // Adicionar ao corpo do documento
    document.body.appendChild(alertElement);

    // Configurar botão de fechar
    const closeButton = alertElement.querySelector('.alert-close');
    closeButton.style.background = 'none';
    closeButton.style.border = 'none';
    closeButton.style.cursor = 'pointer';
    closeButton.style.fontSize = '20px';
    closeButton.style.marginLeft = '15px';
    closeButton.style.opacity = '0.7';
    closeButton.addEventListener('click', function() {
        alertElement.remove();
    });

    // Auto-fechar após 5 segundos
    setTimeout(() => {
        if (alertElement.parentNode) {
            alertElement.remove();
        }
    }, 5000);
}

// Animação de scroll
function revealOnScroll() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight - 100) {
            section.classList.add('visible');
        }
    });
}

// Adicionar estilos CSS para animação
const styleElement = document.createElement('style');
styleElement.textContent = `
    section {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    section.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(styleElement);