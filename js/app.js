const root = document.getElementById('root');

// Array de objetos - é isso que funciona como "banco de dados" temporário.

let personagens = [
    { descricao: 'Monkey D. Luffy', url: 'img/luffy.jpg' },
    { descricao: 'Roronoa Zoro', url: 'img/zoro.jpg' },
    { descricao: 'Nami', url: 'img/nami.jpg' },
    { descricao: 'Usopp', url: 'img/usopp.jpg' },
    { descricao: 'Sanji', url: 'img/sanji.jpg' },
    { descricao: 'Tony Tony Chopper', url: 'img/chopper.jpg' },
    { descricao: 'Nico Robin', url: 'img/robin.jpg' },
    { descricao: 'Franky', url: 'img/franky.jpg' },
    { descricao: 'Brook', url: 'img/brook.jpg' },
    { descricao: 'Jinbe', url: 'img/jinbe.jpg' }
];

// Gera uma imagem cinza de aviso na hora (sem precisar de arquivo nem internet).
// Usada quando a URL cadastrada pelo usuário não carrega.
function imagemPadrao() {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="300" height="400">
            <rect width="100%" height="100%" fill="#333"/>
            <text x="50%" y="50%" fill="#fff" font-size="18"
                  text-anchor="middle" font-family="Arial">
                Imagem indisponível
            </text>
        </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// Marca visualmente qual botão do menu está ativo no momento
function destacarBotaoAtivo(idBotao) {
    document.getElementById('nav-galeria').classList.remove('ativo');
    document.getElementById('nav-cadastro').classList.remove('ativo');
    document.getElementById(idBotao).classList.add('ativo');
}


// Página: Galeria

function Home() {
    destacarBotaoAtivo('nav-galeria');

    if (personagens.length === 0) {
        root.innerHTML = `
            <section class="view">
                <h2>Galeria de Personagens</h2>
                <p>Nenhuma imagem cadastrada ainda.</p>
            </section>
        `;
        return;
    }

    // Monta o HTML de cada miniatura a partir do array de objetos
    const miniaturasHTML = personagens.map((p, i) => `
        <img
            src="${p.url}"
            alt="${p.descricao}"
            title="${p.descricao}"
            class="miniatura ${i === 0 ? 'ativa' : ''}"
            onclick="selecionar(${i})"
            onerror="this.onerror=null; this.src='${imagemPadrao()}'"
        >
    `).join('');

    root.innerHTML = `
        <section class="view">
            <h2>Galeria de Personagens</h2>
            <div class="destaque">
                <img id="imagem-destaque" src="${personagens[0].url}" alt="${personagens[0].descricao}">
            </div>
            <div id="miniaturas-container">${miniaturasHTML}</div>
        </section>
    `;
}

// Troca a imagem em destaque quando uma miniatura é clicada
function selecionar(index) {
    const personagem = personagens[index];

    document.getElementById('imagem-destaque').src = personagem.url;
    document.getElementById('imagem-destaque').alt = personagem.descricao;

    document.querySelectorAll('.miniatura').forEach(m => m.classList.remove('ativa'));
    document.querySelectorAll('.miniatura')[index].classList.add('ativa');
}


// Página: Cadastro

function Register() {
    destacarBotaoAtivo('nav-cadastro');

    root.innerHTML = `
        <section class="view">
            <h2>Cadastrar Novo Personagem</h2>
            <form>
                <div class="campo">
                    <label for="desc">Descrição da imagem</label>
                    <input id="desc" placeholder="Ex: Monkey D. Luffy" />
                </div>
                <div class="campo">
                    <label for="url">URL da imagem</label>
                    <input id="url" placeholder="https://exemplo.com/imagem.jpg" />
                </div>
                <button type="button" onclick="salvar()">Salvar</button>
            </form>
        </section>
    `;
}

// Lê os campos do formulário, monta o objeto e guarda no array
function salvar() {
    const desc = document.getElementById('desc').value.trim();
    const url = document.getElementById('url').value.trim();

    if (desc === '' || url === '') {
        alert('Preencha a descrição e a URL antes de cadastrar.');
        return;
    }

    const img = {
        descricao: desc,
        url: url
    };

    personagens.push(img);

    alert(`"${desc}" cadastrado com sucesso!`);
    Home(); // volta pra galeria já mostrando o item novo
}


// Tema (Claro / Escuro)

function alternarTema() {
    document.body.classList.toggle('dark-mode');
}


// Inicialização

Home();