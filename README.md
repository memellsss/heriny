# Heriny

Site de um projeto acadêmico de robótica da FIAP. Reúne a história do robô Jefersson Ayala, fotos da montagem, componentes, vídeos e a apresentação da equipe.

**[Abrir no navegador](https://heriny.vercel.app/)**

## O que você encontra

- Uma galeria com quatro ângulos do robô.
- A apresentação do sistema, com áreas separadas para Arma e Hardware.
- Vídeos da construção e do robô em movimento.
- A equipe: Melany Ayala, Hector Coelho e Eric Hirano, estudantes do 5º semestre de Sistemas de Informação.
- Um chat com perguntas e respostas sobre o projeto.

🥚 **Easter egg:** abra o botão **Chat** no canto da tela e teste digitar `shreak` no nosso bot!

## Rodar localmente

O site usa HTML, CSS e JavaScript, sem dependências de instalação ou etapa de build. Clone o repositório e sirva os arquivos com Python 3:

```bash
git clone https://github.com/memellsss/heriny.git
cd heriny
python -m http.server 8000
```

Abra [localhost:8000](http://localhost:8000/). Os vídeos do YouTube e as fontes externas precisam de conexão.

## Como editar o site

| Arquivo | Conteúdo |
| --- | --- |
| [`index.html`](index.html) | Seções, galeria, equipe e interface do chat. |
| [`css/styles.css`](css/styles.css) | Reset, tipografia e layout responsivo. |
| [`script.js`](script.js) | Menu, carrossel e respostas do chat. |
| [`img/`](img/) | Fotos do robô, da montagem e da equipe. |

O chat reconhece palavras-chave e responde com conteúdo do catálogo `chatTopics` em `script.js`. Para acrescentar um assunto, inclua as palavras-chave e a resposta nesse catálogo. As perguntas são processadas no navegador, sem envio para um serviço externo.
