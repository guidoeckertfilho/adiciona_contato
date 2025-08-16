const form = document.getElementById('formulario');
const numb = document.getElementById('numero-contato');
const nome = document.getElementById('nome-contato');
const nomes = [];
const numeros = [];
const pNome = document.getElementById('nome-invalido');
const pNumero = document.getElementById('numero-invalido');

let linhas = '';

form.addEventListener('submit', function(e) {
    e.preventDefault();

    adicionaLinha();
    atualizaTabela();
})

function adicionaLinha() {

    if (nomes.includes(nome.value) || numeros.includes(parseFloat(numb.value))) {
        alert('Este nome ou número já foram adicionados!')
    } else if (verificaValidacao() == true) {
        nomes.push(nome.value);
        numeros.push(parseFloat(numb.value));

        let linha = '<tr>'
        linha += `<td id="nome">${nome.value}</td>`
        linha += `<td id="numero">(${numb.value.slice(0, 2)}) ${numb.value.slice(2, 11)}</td>`
        linha += '</tr>'
    
        linhas += linha;

        nome.value = '';
        numb.value = '';
    }
    
}

function atualizaTabela() {
    const tabela = document.querySelector('tbody');
    tabela.innerHTML = linhas;
}

function verificaNome() {
    if (nome.value.length < 4) {
        return false;
    } else if (nome.value.split(' ').length < 2) {
        return false;
    } else {
        return true;
    }
}

function verificaNumero() {
    if (numb.value.length < 11) {
        return false;
    } else if (numb.value.length > 11) {
        return false;
    } else {
        return true;
    }
}

function verificaValidacao() {
    if (verificaNome() == true && verificaNumero() == true) {
        pNome.style.display = "";
        pNumero.style.display = "";
        return true;
    } else if (verificaNome() == false && verificaNumero() == true) {
        pNome.style.display = 'block';
        return false;
    } else if (verificaNome() == true && verificaNumero() == false) {
        pNumero.style.display = 'block';
        return false;
    } else {
        return false;
    }
}