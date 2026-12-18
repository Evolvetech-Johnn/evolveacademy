// js/cadastro.js
const formulario = document.getElementById('form-cadastro');
const status = document.getElementById('status');

const MENSAGENS = {
  nome: { valueMissing: 'Informe seu nome completo.', tooShort: 'Digite nome e sobrenome.' },
  telefone: { valueMissing: 'Informe seu WhatsApp.', patternMismatch: 'Use o formato (11) 91234-5678.' },
  email: { valueMissing: 'Informe seu e-mail.', typeMismatch: 'Esse e-mail parece incompleto. Exemplo: nome@email.com' },
  senha: { valueMissing: 'Crie uma senha.', tooShort: 'A senha precisa de pelo menos 8 caracteres.' },
  confirmacao: { valueMissing: 'Repita a senha.' },
  aceite: { valueMissing: 'Para continuar, aceite a política de privacidade.' },
};

function mensagemDeErro(campo) {
  const textos = MENSAGENS[campo.name] ?? {};
  for (const tipo in campo.validity) {
    if (campo.validity[tipo] && textos[tipo]) return textos[tipo];
  }
  return campo.validationMessage;
}

function mostrarErro(campo, texto) {
  const invalido = texto !== '';
  campo.setAttribute('aria-invalid', String(invalido));
  document.getElementById(`${campo.id}-erro`).textContent = texto;
  return !invalido;
}

function validarCampo(campo) {
  // regras que o HTML sozinho não cobre entram como erro personalizado
  if (campo.name === 'confirmacao') {
    campo.setCustomValidity(campo.value !== formulario.senha.value ? 'As senhas não são iguais.' : '');
  }
  if (campo.name === 'nascimento') {
    const maiorDeIdade = !campo.value || idadeEm(campo.value) >= 16;
    campo.setCustomValidity(maiorDeIdade ? '' : 'O cadastro é para maiores de 16 anos.');
  }
  return mostrarErro(campo, campo.checkValidity() ? '' : mensagemDeErro(campo));
}

function idadeEm(dataIso) {
  const nascimento = new Date(dataIso);
  const hoje = new Date();
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const jaFezAniversario = hoje.getMonth() > nascimento.getMonth()
    || (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() >= nascimento.getDate());
  return jaFezAniversario ? idade : idade - 1;
}

// máscara do telefone: (11) 91234-5678
formulario.telefone.addEventListener('input', (evento) => {
  const digitos = evento.target.value.replace(/\D/g, '').slice(0, 11);
  const ddd = digitos.slice(0, 2);
  const parteA = digitos.slice(2, 7);
  const parteB = digitos.slice(7);
  let texto = ddd ? `(${ddd}` : '';
  if (ddd.length === 2) texto += ') ' + parteA;
  if (parteB) texto += '-' + parteB;
  evento.target.value = texto;
});

// contador de caracteres da observação
const obs = formulario.obs;
const contador = document.getElementById('obs-contador');
obs.addEventListener('input', () => {
  contador.textContent = `${obs.value.length} de ${obs.maxLength} caracteres`;
});

// força da senha: três níveis, sempre com texto (nunca só cor)
const forca = document.getElementById('senha-forca');
function nivelDaSenha(senha) {
  let pontos = 0;
  if (senha.length >= 8) pontos++;
  if (/[a-z]/.test(senha) && /[A-Z]/.test(senha)) pontos++;
  if (/\d/.test(senha) && /[^A-Za-z0-9]/.test(senha)) pontos++;
  return pontos;
}
formulario.senha.addEventListener('input', () => {
  const n = nivelDaSenha(formulario.senha.value);
  const rotulos = ['Use 8 ou mais caracteres, com letras e números.', 'Senha fraca', 'Senha razoável', 'Senha forte'];
  forca.dataset.nivel = String(n);
  forca.textContent = formulario.senha.value ? rotulos[n] : rotulos[0];
  // se a confirmação já foi preenchida, ela precisa ser conferida de novo
  if (formulario.confirmacao.value) validarCampo(formulario.confirmacao);
});

// mostrar e esconder a senha
const botaoVer = document.querySelector('.senha__ver');
botaoVer.addEventListener('click', () => {
  const mostrando = formulario.senha.type === 'text';
  formulario.senha.type = mostrando ? 'password' : 'text';
  botaoVer.textContent = mostrando ? 'Mostrar' : 'Ocultar';
  botaoVer.setAttribute('aria-pressed', String(!mostrando));
});

// validação: ao sair do campo e, depois do primeiro erro, a cada tecla
// só entram os campos que têm um parágrafo de erro (id do campo + "-erro")
const campos = [...formulario.elements].filter((el) => el.id && document.getElementById(`${el.id}-erro`));
for (const campo of campos) {
  campo.addEventListener('blur', () => validarCampo(campo));
  campo.addEventListener('input', () => {
    if (campo.getAttribute('aria-invalid') === 'true') validarCampo(campo);
  });
}

// "pelo menos um serviço" é uma regra do grupo, não de um campo só
const servicos = [...formulario.querySelectorAll('input[name="servicos"]')];
function validarServicos() {
  const algum = servicos.some((caixa) => caixa.checked);
  document.getElementById('servicos-erro').textContent = algum ? '' : 'Escolha pelo menos um serviço.';
  return algum;
}
servicos.forEach((caixa) => caixa.addEventListener('change', validarServicos));

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const invalidos = campos.filter((campo) => !validarCampo(campo));
  const servicosOk = validarServicos();

  if (invalidos.length > 0 || !servicosOk) {
    const total = invalidos.length + (servicosOk ? 0 : 1);
    status.className = 'status status--erro';
    status.textContent = `Revise ${total} ${total === 1 ? 'campo' : 'campos'} antes de enviar.`;
    (invalidos[0] ?? servicos[0]).focus(); // leva o foco ao primeiro problema
    return;
  }

  const botao = formulario.querySelector('[type="submit"]');
  botao.disabled = true;
  status.className = 'status';
  status.textContent = 'Enviando…';

  // a senha nunca entra no objeto que seria enviado como dado de cadastro público
  const dados = Object.fromEntries(new FormData(formulario));
  delete dados.senha;
  delete dados.confirmacao;
  dados.servicos = new FormData(formulario).getAll('servicos');

  try {
    await enviarCadastro(dados);
    status.className = 'status status--ok';
    status.textContent = `Cadastro feito, ${dados.nome.split(' ')[0]}! Enviamos a confirmação para o seu WhatsApp.`;
    formulario.reset();
    contador.textContent = '0 de 200 caracteres';
    forca.dataset.nivel = '0';
    for (const campo of campos) campo.removeAttribute('aria-invalid');
  } catch {
    status.className = 'status status--erro';
    status.textContent = 'Não conseguimos concluir agora. Tente de novo em instantes.';
  } finally {
    botao.disabled = false;
  }
});

// no site de exemplo não há servidor: o envio é simulado
// em um projeto real, troque o corpo desta função por um fetch('/api/cadastro', { method: 'POST', ... })
function enviarCadastro(dados) {
  console.log('Cadastro (simulado):', dados);
  return new Promise((resolver) => setTimeout(resolver, 600));
}
