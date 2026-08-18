# Pokedex-Iterativa
# 🔴 Pokédex JS

Aplicação web interativa que simula uma Pokédex clássica, consumindo dados em tempo real da [PokéAPI](https://pokeapi.co/).

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PokéAPI](https://img.shields.io/badge/PokéAPI-v2-EF5350?style=for-the-badge&logo=pokemon&logoColor=white)

---

## 💻 Sobre o Projeto

O projeto renderiza a Pokédex sobre uma imagem base utilizando posicionamento absoluto no CSS. Ele realiza requisições assíncronas à PokéAPI para buscar dados e sprites animados dos Pokémon da 5ª Geração (Black & White).

### ⚙️ Funcionalidades

- **Busca por Nome ou Número:** Digite o nome (ex: `pikachu`) ou o ID (ex: `25`) no campo de busca.
- **Navegação com Botões:** Botões `Prev <` e `Next >` para alternar sequencialmente entre os Pokémon.
- **Sprites Animados:** Exibição dos sprites em GIF animados diretamente na tela da Pokédex.
- **Estados de Interface:** 
  - Exibe `Loading...` enquanto os dados são carregados.
  - Esconde a imagem e avisa caso o Pokémon não seja encontrado.
  - Limpa automaticamente o campo de texto após a busca.

---

## 📂 Estrutura do Projeto

```text
.
├── index.html          # Estrutura principal com a imagem base e os seletores
├── pokedex.png         # Imagem base do dispositivo Pokédex
├── favicon-16x16.png   # Ícone da aba do navegador
├── css/
│   └── style.css       # Estilização, fontes e posicionamento relativo/absoluto
└── js/
    └── script.js       # Consumo da PokéAPI, manipulação da DOM e eventos
