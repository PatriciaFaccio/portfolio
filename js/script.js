// Alternar tema claro/escuro
const btnTema = document.getElementById('temaBtn');
btnTema.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  btnTema.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Validação e simulação do envio do formulário
document.getElementById('form-contato').addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  // Verifica se os campos estão preenchidos
  if (!nome || !email || !mensagem) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  // Regex atualizado e mais flexível para validar e-mails
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    alert('Por favor, insira um e-mail válido.');
    return;
  }

  // Simulação de envio e mensagem de sucesso
  alert('Mensagem enviada com sucesso!');

  // Limpa os campos após o envio
  this.reset();
});
