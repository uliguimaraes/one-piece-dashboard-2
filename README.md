# 🏴‍☠️ Galeria de Imagens - One Piece (SPA)

Aplicação web interativa para exibição e cadastro dinâmico de personagens do universo de **One Piece**. O projeto foi desenvolvido como uma **Single Page Application (SPA)** em JavaScript vanilla, sem recarregamento de página durante a navegação.

---

## 🚀 Funcionalidades

- **Navegação SPA:** Alternância entre a visualização da galeria e a tela de cadastro sem *refresh* do navegador.
- **Renderização Dinâmica:** As imagens e miniaturas são geradas dinamicamente a partir de um array de objetos literais.
- **Cadastro de Personagens:** Formulário com validação de campos para adicionar novas imagens à galeria em tempo real.
- **Tratamento de Links Quebrados (Fallback):** Uso de SVG inline dinâmico via `onerror` caso a URL da imagem não carregue.
- **Destaque Interativo:** Clique em qualquer miniatura para expandir a imagem no painel principal.
- **Dark Mode:** Botão no cabeçalho para alternar entre o tema claro e escuro.
- **Layout Responsivo:** Adaptação do grid de miniaturas e elementos para telas móbiles e desktop.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica do documento e contêiner base (`#root`).
- **CSS3:** Variáveis CSS (`--var`), Flexbox, Grid Layout e Media Queries para responsividade.
- **JavaScript (ES6+):** Manipulação do DOM, Objetos Literais, Arrays (`.map()`, `.push()`) e manipulação de eventos.

---

## 📁 Estrutura do Projeto

```text
├── css/
│   └── style.css       # Estilização global, temas e layout responsivo
├── img/                # Imagens locais do projeto
├── js/
│   └── app.js          # Lógica da SPA, renderização dinâmica e eventos
├── index.html          # Arquivo HTML principal (ponto de entrada)
└── README.md           # Documentação do projeto
