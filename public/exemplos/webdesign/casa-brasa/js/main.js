/* Casa Brasa: comportamento da página.
   Cada bloco só roda se a página tiver os elementos que ele usa. */
'use strict';

document.documentElement.classList.add('js'); // o CSS passa a assumir que há JavaScript

/* 1. Menu móvel ------------------------------------------------------------ */
const botaoMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');

function definirMenu(aberto) {
  botaoMenu.setAttribute('aria-expanded', String(aberto)); // leitores de tela anunciam "expandido"
  menu.dataset.aberto = String(aberto); // o CSS mostra ou esconde pelo atributo
}

if (botaoMenu && menu) {
  botaoMenu.addEventListener('click', () => {
    definirMenu(botaoMenu.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') {
      definirMenu(false);
      botaoMenu.focus(); // devolve o foco a quem abriu o menu
    }
  });

  menu.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) definirMenu(false);
  });
}

/* 2. Cardápio: busca os dados e desenha os cards --------------------------- */
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

const CATEGORIAS = {
  todos: 'Todos',
  cafes: 'Cafés',
  frios: 'Bebidas geladas',
  doces: 'Para acompanhar',
};

const listaCardapio = document.querySelector('#lista-cardapio');
if (listaCardapio) iniciarCardapio(listaCardapio);

async function iniciarCardapio(lista) {
  const status = document.querySelector('#status-cardapio');
  status.textContent = 'Carregando o cardápio…';

  try {
    const resposta = await fetch('data/cardapio.json');
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`); // fetch só rejeita em falha de rede
    const itens = await resposta.json();

    montarFiltros(itens, lista, status);
    desenharItens(itens, 'todos', lista, status);
  } catch (erro) {
    console.error('cardápio', erro);
    status.textContent = 'Não foi possível carregar o cardápio agora. Atualize a página em instantes.';
  }
}

function desenharItens(itens, categoria, lista, status) {
  const modelo = document.querySelector('#modelo-item');
  const visiveis = categoria === 'todos' ? itens : itens.filter((item) => item.categoria === categoria);

  const fragmento = document.createDocumentFragment();
  for (const item of visiveis) {
    const card = modelo.content.cloneNode(true);
    // textContent trata o valor como texto puro: nada de HTML vindo dos dados é interpretado
    card.querySelector('.card__nome').textContent = item.nome;
    card.querySelector('.card__preco').textContent = moeda.format(item.preco);
    card.querySelector('.card__descricao').textContent = item.descricao;
    card.querySelector('.badge').textContent = CATEGORIAS[item.categoria];
    fragmento.append(card);
  }

  lista.replaceChildren(fragmento);
  status.textContent = `${visiveis.length} ${visiveis.length === 1 ? 'item' : 'itens'} em "${CATEGORIAS[categoria]}".`;
}

function montarFiltros(itens, lista, status) {
  const caixa = document.querySelector('#filtros');

  for (const [categoria, rotulo] of Object.entries(CATEGORIAS)) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'btn btn--secundario btn--filtro';
    botao.textContent = rotulo;
    botao.dataset.categoria = categoria;
    botao.setAttribute('aria-pressed', String(categoria === 'todos'));
    caixa.append(botao);
  }

  caixa.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button');
    if (!botao) return;
    for (const outro of caixa.querySelectorAll('button')) {
      outro.setAttribute('aria-pressed', String(outro === botao));
    }
    desenharItens(itens, botao.dataset.categoria, lista, status);
  });

  caixa.hidden = false; // os filtros só aparecem porque o JavaScript funcionou
}

/* 3. Diálogo "Como encomendar" --------------------------------------------- */
const dialogo = document.querySelector('#dialogo-pedido');
const abrirDialogo = document.querySelector('[data-abrir-dialogo]');

if (dialogo && abrirDialogo && typeof dialogo.showModal === 'function') {
  abrirDialogo.hidden = false; // sem suporte a <dialog>, o botão nem aparece
  abrirDialogo.addEventListener('click', () => dialogo.showModal());
  dialogo.addEventListener('click', (evento) => {
    if (evento.target === dialogo) dialogo.close(); // clique no fundo escuro fecha
  });
}

/* 4. Formulário de contato: validação ------------------------------------- */
const MENSAGENS = {
  nome: { valueMissing: 'Conte como podemos te chamar.', tooShort: 'Use pelo menos 2 letras.' },
  email: {
    valueMissing: 'Informe um e-mail para a resposta.',
    typeMismatch: 'Esse e-mail não parece válido: confira o @ e o final (.com.br).',
  },
  telefone: { patternMismatch: 'Use DDD e número, por exemplo (11) 91234-5678.' },
  assunto: { valueMissing: 'Escolha o assunto da mensagem.' },
  mensagem: { valueMissing: 'Escreva a sua mensagem.', tooShort: 'Conte um pouco mais (mínimo de 10 caracteres).' },
  consentimento: { valueMissing: 'Precisamos da sua autorização para responder.' },
};

function mensagemDeErro(campo) {
  const textos = MENSAGENS[campo.name] ?? {};
  for (const tipo in campo.validity) {
    if (campo.validity[tipo] && textos[tipo]) return textos[tipo];
  }
  return campo.validationMessage; // texto padrão do navegador, se não escrevemos um nosso
}

function validarCampo(campo) {
  const valido = campo.checkValidity();
  campo.setAttribute('aria-invalid', String(!valido));
  document.getElementById(`${campo.id}-erro`).textContent = valido ? '' : mensagemDeErro(campo);
  return valido;
}

function iniciarFormulario(formulario) {
  formulario.noValidate = true; // o JavaScript assume as mensagens; sem ele, valem as do navegador
  const campos = [...formulario.elements].filter((elemento) => elemento.name);
  const status = document.querySelector('#status-form');

  for (const campo of campos) {
    campo.addEventListener('blur', () => validarCampo(campo));
    campo.addEventListener('input', () => {
      // depois do primeiro erro, corrige em tempo real; antes disso, não interrompe quem está digitando
      if (campo.getAttribute('aria-invalid') === 'true') validarCampo(campo);
    });
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const invalidos = campos.filter((campo) => !validarCampo(campo));

    if (invalidos.length > 0) {
      status.className = 'alerta alerta--erro';
      status.textContent = `Revise ${invalidos.length} ${invalidos.length === 1 ? 'campo' : 'campos'} antes de enviar.`;
      invalidos[0].focus(); // leva o foco ao primeiro problema
      return;
    }

    // Site estático: aqui entraria um fetch POST para uma API (veja o módulo 3 do curso Full-Stack).
    status.className = 'alerta alerta--sucesso';
    status.textContent = 'Mensagem enviada! Respondemos em até 1 dia útil.';
    formulario.reset();
  });
}

const formularioContato = document.querySelector('#form-contato');
if (formularioContato) iniciarFormulario(formularioContato);
