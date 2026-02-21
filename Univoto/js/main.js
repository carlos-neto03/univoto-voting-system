function aumentarFonte() {
  document.body.style.fontSize = 'larger';
}

function diminuirFonte() {
  document.body.style.fontSize = 'smaller';
}

function alternarModoEscuro() {
  document.body.classList.toggle('dark-mode');
}

// Validação simples
function validarLogin() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!email || !password) {
    alert("Por favor, preencha todos os campos.");
    return false;
  }

  // Simular redirecionamento (depois podes trocar para 'home.html')
  window.location.href = "home.html";
  return false;
}
