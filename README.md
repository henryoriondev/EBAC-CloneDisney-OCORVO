# O Corvo - Landing Page

Landing Page inspirada no filme **O Corvo (The Crow)**, desenvolvida como atividade prática do curso de Desenvolvimento Full Stack da EBAC.

O projeto foi construído utilizando HTML, SCSS, JavaScript e Gulp, seguindo a estrutura de componentes e organização de estilos semelhante ao projeto de referência do Disney+.

##  Sobre o Projeto

A aplicação apresenta uma página promocional inspirada no universo sombrio e gótico do filme O Corvo, contendo:

* Hero Section com destaque para o filme;
* Seção de atrações;
* Planos de assinatura;
* Seção "Assista do seu jeito";
* Dispositivos disponíveis;
* FAQ interativa;
* Rodapé institucional.

## Tecnologias Utilizadas

* HTML5
* SCSS (Sass)
* JavaScript
* Gulp
* Node.js

## Estrutura do Projeto

```text
src/
├── images/
├── scripts/
│   └── main.js
└── styles/
    ├── _available-devices.scss
    ├── _faq.scss
    ├── _footer.scss
    ├── _header.scss
    ├── _hero.scss
    ├── _plans.scss
    ├── _shows.scss
    ├── _variaveis.scss
    └── main.scss

dist/
├── css/
├── images/
└── js/

index.html
gulpfile.js
package.json
```

##  Instalação

Clone o repositório:

```bash
git clone https://github.com/henryoriondev/EBAC-CloneDisney-OCORVO.git
```

Instale as dependências:

```bash
npm install
```

## Executando o Projeto

Gerar os arquivos de build:

```bash
npm run build
```

Executar modo desenvolvimento:

```bash
npm run dev
```

Abrir utilizando Live Server ou navegador.

## Responsividade

O projeto foi desenvolvido com layout responsivo para:

* Desktop
* Tablet
* Smartphone

## Objetivos de Aprendizagem

Durante o desenvolvimento foram aplicados conceitos de:

* Estruturação semântica HTML;
* Organização de estilos com SCSS;
* Componentização de estilos;
* Automação de tarefas com Gulp;
* Manipulação do DOM com JavaScript;
* Desenvolvimento responsivo.

## Autor

Henry Orion Monteiro Machado de Souza

Projeto desenvolvido para fins educacionais.
O filme "O Corvo" e seus elementos visuais pertencem aos respectivos detentores dos direitos autorais.
