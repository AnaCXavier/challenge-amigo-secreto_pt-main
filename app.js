let listaDeAmigos = [];

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
    }

// Mensagem inicial
function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do Amigo Secreto');
    exibirTextoNaTela('p', 'Adicione amigos e sorteie quem vai tirar quem!');
}

exibirMensagemInicial();

// Adicionar amigo com gênero
function adicionarAmigo() {
    let nome = document.querySelector('#amigo').value.trim();
    let genero = prompt("Digite o gênero do amigo: M para Masculino, F para Feminino").toUpperCase();

    if (nome && (genero === "M" || genero === "F")) {
        listaDeAmigos.push({ nome, genero });
        atualizarLista();
        document.querySelector('#amigo').value = '';
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        alert("Nome ou gênero inválido. Digite M ou F.");
    }
}

// Atualizar lista na tela
function atualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    listaDeAmigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo.nome;
        lista.appendChild(li);
    });
}

// Sortear amigo
function sortearAmigo() {
    if (listaDeAmigos.length === 0) {
        alert('Não há amigos para sortear.');
        return;
    }

    let indice = Math.floor(Math.random() * listaDeAmigos.length);
    let amigo = listaDeAmigos[indice];
    let palavra = amigo.genero === "F" ? "sorteada" : "sorteado";

    document.getElementById('resultado').innerHTML = `<li>${amigo.nome} foi ${palavra}!</li>`;
    exibirTextoNaTela('p', `${amigo.nome} foi ${palavra}!`);

    // Remove da lista
    listaDeAmigos.splice(indice, 1);
    atualizarLista();
}

// Reiniciar jogo
function reiniciarJogo() {
    listaDeAmigos = [];
    document.querySelector('#amigo').value = '';
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('reiniciar').setAttribute('disabled', true);
    exibirMensagemInicial();
}
