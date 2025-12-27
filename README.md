# ListaFilmes - SiteFlix

## 📋 Sobre o Projeto

Este projeto foi desenvolvido com o objetivo de **testar e aprimorar minhas habilidades de desenvolvimento web**, focando especialmente na prática e compreensão de conceitos importantes como:

- **Scroll Infinito (Infinite Scroll)**
- **Consumo de APIs REST**
- **Manipulação do DOM com JavaScript**
- **Requisições assíncronas (async/await)**
- **Event Listeners**
- **CSS Grid e Flexbox**

## 🎯 Objetivos de Aprendizado

O projeto foi criado para:
- Praticar e entender a implementação de **scroll infinito**
- Aprender a trabalhar com APIs externas
- Desenvolver habilidades em JavaScript moderno (ES6+)
- Criar uma interface responsiva e moderna
- Entender o fluxo de requisições assíncronas

## 🚀 Funcionalidades

- **Carrossel de filmes em destaque**: Exibe filmes aleatórios que trocam automaticamente a cada 5 segundos no topo da página
- **Scroll Infinito**: Carrega mais filmes automaticamente quando o usuário se aproxima do final da página
- **Interface moderna**: Design inspirado em plataformas de streaming

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura da página
- **CSS3**: Estilização com Grid e Flexbox
- **JavaScript (ES6+)**: Lógica e interatividade
  - `async/await` para requisições assíncronas
  - `fetch API` para comunicação com a API
  - `Event Listeners` para detectar scroll
  - Manipulação dinâmica do DOM

## 📡 API Utilizada

Este projeto utiliza a **[The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api)** para obter informações sobre filmes.

### Endpoints Utilizados:
- `GET /discover/movie`: Para buscar filmes populares
- `GET /image/tmdb.org/t/p/`: Para obter imagens dos filmes (posters e backgrounds)

### Recursos da API:
- Lista de filmes populares
- Imagens de alta qualidade (posters e backgrounds)
- Informações como título, nota de avaliação, etc.

## 🔄 Implementação do Scroll Infinito

O scroll infinito foi implementado utilizando:

1. **Event Listener de Scroll**: Monitora a posição do scroll na página
2. **Cálculo de Posição**: Verifica quando o usuário está próximo do final (200px antes do fim)
3. **Controle de Estado**: Utiliza uma flag `carregando` para evitar requisições duplicadas
4. **Paginação**: Incrementa o número da página a cada carregamento
5. **Criação Dinâmica de Elementos**: Adiciona novos filmes ao DOM conforme são carregados

```javascript
window.addEventListener('scroll', () => {
  const scrollAtual = window.innerHeight + window.scrollY;
  const alturaTotal = document.body.offsetHeight;
  
  if (scrollAtual >= alturaTotal - 200) {
    carregarMaisFilmes();
  }
});
```

## 📁 Estrutura do Projeto

```
Listafilmes/
├── index.html      # Estrutura HTML
├── style.css       # Estilos da aplicação
└── script.js       # Lógica JavaScript
```

## 🎨 Características Visuais

- Design moderno inspirado em plataformas de streaming
- Gradiente escuro no background para melhor legibilidade
- Transições suaves entre imagens
- Layout responsivo com CSS Grid

## 📝 Notas

Este é um projeto de aprendizado e prática, desenvolvido para consolidar conhecimentos em desenvolvimento web front-end, especialmente focando no conceito de scroll infinito e consumo de APIs.

