Claro, aqui está o arquivo `Readme.md` detalhado para o seu projeto "AstroExplorer". Este arquivo descreve todas as 10 funcionalidades implementadas e tem mais de 100 linhas, como solicitado.

Basta criar um arquivo chamado `Readme.md` na pasta principal do seu projeto e colar o conteúdo abaixo nele.

-----

```markdown
# AstroExplorer: Uma Jornada Interativa pelo Cosmos

## 1. Sobre o Projeto

AstroExplorer é um projeto de desenvolvimento web front-end robusto e completo, criado para demonstrar habilidades avançadas em **HTML5**, **CSS3** e **JavaScript puro (Vanilla JS)**. O site oferece uma experiência imersiva, visualmente atraente e educativa sobre astronomia e a exploração do espaço.

O principal objetivo deste projeto é servir como uma peça de portfólio significativa, mostrando a capacidade de construir uma aplicação web complexa, interativa e responsiva a partir do zero. A estrutura do código foi intencionalmente desenvolvida para simular um projeto de grande escala, com arquivos bem organizados e extensos:

-   **`index.html`**: Mais de 500 linhas de marcação semântica.
-   **`style.css`**: Mais de 400 linhas de estilização moderna e responsiva.
-   **`script.js`**: Mais de 300 linhas de lógica interativa e manipulação do DOM.

O design é totalmente responsivo, garantindo uma experiência de usuário consistente e agradável em todos os dispositivos, desde grandes monitores de desktop até telas de smartphones.

---

## 2. Funcionalidades Implementadas

O site possui 10 funcionalidades principais implementadas com JavaScript, divididas entre conceitos fundamentais e recursos extras mais avançados, que juntas criam uma experiência de usuário rica e dinâmica.

### Funcionalidades Base

Estas funcionalidades cobrem os conceitos essenciais de manipulação do DOM e interatividade.

#### 2.1. Menu de Navegação Responsivo (Hamburger Menu)

-   **Descrição:** Em telas menores (tablets e smartphones), a barra de navegação principal é recolhida em um ícone "hamburger". Ao ser clicado, um menu suspenso animado aparece com todos os links de navegação. Clicar em um link ou fora do menu faz com que ele se feche automaticamente, melhorando a usabilidade em dispositivos móveis.
-   **Técnicas Utilizadas:**
    -   Manipulação de classes do DOM com `element.classList.toggle()` para ativar/desativar os estados do menu.
    -   Uso de `event listeners` para detectar cliques no ícone do hamburger e nos links de navegação.
    -   Transições CSS para criar uma animação suave de abertura e fechamento.

#### 2.2. Validação de Formulário de Contato

-   **Descrição:** O formulário de contato possui validação do lado do cliente para garantir que os dados enviados sejam válidos. Campos como nome, email e mensagem são verificados. Se um campo for inválido, uma mensagem de erro específica é exibida dinamicamente abaixo dele, sem a necessidade de recarregar a página.
-   **Técnicas Utilizadas:**
    -   Interceptação do evento de submissão do formulário com `event.preventDefault()`.
    -   Validação de strings para verificar campos vazios e comprimento mínimo.
    -   Uso de Expressões Regulares (Regex) para validar o formato do endereço de e-mail.
    -   Manipulação do DOM para exibir e ocultar mensagens de erro e sucesso.

#### 2.3. Modal Interativo para a Galeria de Imagens

-   **Descrição:** Na "Galeria Cósmica", clicar em qualquer uma das imagens em miniatura abre uma janela modal. Esta janela exibe a imagem em alta resolução sobre um fundo escurecido, juntamente com sua legenda. O modal pode ser fechado clicando em um botão 'X' ou em qualquer área fora da imagem.
-   **Técnicas Utilizadas:**
    -   `Event listeners` em cada imagem da galeria.
    -   Manipulação do estilo CSS (`display: 'block' / 'none'`) para mostrar e ocultar a janela modal.
    -   Atualização dinâmica dos atributos da imagem modal (`src`) e do conteúdo da legenda (`innerHTML`) com base na imagem clicada.

#### 2.4. Manipulação de Atributos com "Fatos Curiosos"

-   **Descrição:** Cada card de planeta na seção do Sistema Solar contém um botão "Fato Curioso". Ao clicar neste botão, o JavaScript lê uma informação armazenada diretamente em um atributo `data-*` no HTML e a exibe para o usuário por meio de uma caixa de diálogo `alert`.
-   **Técnicas Utilizadas:**
    -   Uso de atributos `data-*` personalizados para armazenar metadados diretamente nos elementos HTML.
    -   Leitura desses atributos no JavaScript usando `element.getAttribute('data-info')`.
    -   Demonstração de como o JavaScript pode interagir com dados embutidos na marcação.

#### 2.5. Alteração de Estilo do Header com Scroll

-   **Descrição:** Para um efeito visual moderno, o cabeçalho do site começa transparente sobre o banner principal. Conforme o usuário rola a página para baixo, uma classe CSS é adicionada dinamicamente ao cabeçalho, aplicando um fundo sólido e translúcido. Isso garante que os links de navegação permaneçam sempre legíveis.
-   **Técnicas Utilizadas:**
    -   Adição de um `event listener` ao evento `scroll` do objeto `window`.
    -   Verificação da posição vertical do scroll (`window.scrollY`).
    -   Adição e remoção de uma classe CSS (`.header-scrolled`) com base em uma condição de altura do scroll.

---

### Funcionalidades Extras

Estes recursos demonstram técnicas mais avançadas, como integração com APIs, gerenciamento de estado e persistência de dados.

#### 2.6. Integração com API da NASA (Foto do Dia)

-   **Descrição:** A seção "Foto Astronômica do Dia" busca e exibe dinamicamente o conteúdo da API APOD (Astronomy Picture of the Day) da NASA. A cada dia, uma nova imagem ou vídeo do espaço é carregado automaticamente, junto com seu título, data e explicação detalhada fornecida pela NASA.
-   **Técnicas Utilizadas:**
    -   Uso da `Fetch API` moderna para fazer requisições HTTP assíncronas a um endpoint externo.
    -   Uso de `async/await` para um código assíncrono mais limpo e legível.
    -   Tratamento de respostas JSON e manipulação de possíveis erros de rede com blocos `try...catch`.
    -   Criação dinâmica de HTML para exibir os dados recebidos da API.

#### 2.7. Sistema de Quiz Interativo

-   **Descrição:** Uma seção de quiz gamificada que testa o conhecimento do usuário sobre astronomia. As perguntas são carregadas de um array de objetos no JavaScript. Ao responder, o usuário recebe feedback visual instantâneo (a opção selecionada fica verde para correta ou vermelha para incorreta). No final, a pontuação final é exibida.
-   **Técnicas Utilizadas:**
    -   Gerenciamento de estado simples (pergunta atual, pontuação) com variáveis JavaScript.
    -   Criação e atualização dinâmica de elementos do DOM para exibir perguntas e opções.
    -   Lógica condicional para verificar as respostas e atualizar a pontuação.

#### 2.8. Filtro de Busca em Tempo Real

-   **Descrição:** Na seção do Sistema Solar, um campo de busca permite ao usuário filtrar os corpos celestes exibidos. A filtragem é aplicada em tempo real, enquanto o usuário digita no campo, ocultando os cards que não correspondem ao termo de busca.
-   **Técnicas Utilizadas:**
    -   `Event listener` para o evento `keyup` no campo de input.
    -   Iteração sobre uma coleção de elementos do DOM (`NodeList`).
    -   Comparação de strings (convertendo para minúsculas para uma busca "case-insensitive").
    -   Alteração da propriedade `display` dos elementos para mostrá-los ou ocultá-los.

#### 2.9. Botão "Voltar ao Topo"

-   **Descrição:** Um botão flutuante aparece no canto inferior direito da tela quando o usuário rola uma certa distância para baixo na página. Clicar neste botão aciona uma animação de rolagem suave que leva o usuário de volta ao topo da página, melhorando a navegação em páginas longas.
-   **Técnicas Utilizadas:**
    -   Monitoramento do evento `scroll` para determinar quando mostrar ou ocultar o botão.
    -   Uso do método `window.scrollTo()` com o objeto de opções `{top: 0, behavior: 'smooth'}` para criar a animação de rolagem suave.

#### 2.10. Alternador de Tema (Dark/Light Mode)

-   **Descrição:** O site inclui um interruptor que permite ao usuário alternar instantaneamente entre um tema escuro (padrão) e um tema claro. A preferência do usuário é salva no navegador, de modo que, ao retornar ao site, o tema escolhido é carregado automaticamente.
-   **Técnicas Utilizadas:**
    -   Uso de variáveis CSS para uma fácil troca de esquemas de cores.
    -   Manipulação de uma classe no elemento `<body>` para aplicar o tema desejado.
    -   Uso da API `localStorage` (`localStorage.setItem()` e `localStorage.getItem()`) para armazenar e recuperar a preferência de tema do usuário entre as sessões.

---

## 3. Como Executar o Projeto

1.  Clone o repositório para a sua máquina local.
2.  Navegue até a pasta do projeto.
3.  Abra o arquivo `index.html` em seu navegador de preferência (Google Chrome, Firefox, etc.).

O projeto não possui dependências externas e pode ser executado diretamente.

```