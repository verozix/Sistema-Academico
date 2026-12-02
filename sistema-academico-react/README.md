# Sistema de Gerenciamento Acadêmico — React (Aula 12)

Primeira versão em **React** do Sistema de Gerenciamento Acadêmico, criada com **Vite**.
Atividade prática de **Programação Web I** — UNIVEST (Prof. Josemar Cristiano da Silva).

O projeto das aulas anteriores (HTML + CSS + JavaScript puro) foi convertido em uma **SPA**: existe um único `index.html` e a interface é montada por componentes React escritos em **JSX**.

## Estrutura

```
sistema-academico-react/
├── index.html          (único HTML da aplicação; contém a div #root)
├── package.json        (scripts, dependencies e devDependencies)
├── vite.config.js
└── src/
    ├── main.jsx        (ponto de entrada: createRoot + App)
    ├── App.jsx         (componente raiz: cabeçalho, menu, dashboard, listas, rodapé)
    ├── App.css         (estilos do App, mobile-first)
    └── index.css       (reset e estilos globais)
```

## Como executar

```bash
npm install     # instala as dependências (cria node_modules)
npm run dev     # inicia o Vite em http://localhost:5173
npm run build   # gera a versão de produção em dist/
npm run preview # serve a versão de produção localmente
```

> É preciso ter o **Node.js** instalado (`node --version` e `npm --version`). Não há back-end: o Node só executa as ferramentas de desenvolvimento.

## Onde está cada exercício

| Exercícios | Onde |
|---|---|
| 15 a 34, 41 a 52 | `src/App.jsx` |
| 34 a 39 | `src/App.css` |
| 35 | `src/App.css` (`.app`) |
| 4, 11 a 13 | `index.html` e `src/main.jsx` |
| 14 | remoção do conteúdo padrão do template do Vite |
| 62, 63 | `npm run build` → pasta `dist/` |
| 56 a 61, 67 a 71 | testes de erro documentados abaixo (o código entregue está correto) |
| 1 a 3, 9, 10, 16, 19, 21 a 23, 26, 40, 47, 48, 53 a 55, 59, 63, 65, 66, 72 | respostas abaixo |

## Decisões de implementação

- **Totais derivados dos arrays** (ex. 44). `totalAlunos` é `alunos.length`, e o mesmo vale para cursos, matrículas e usuários: nenhum total é digitado à mão, então nunca fica desatualizado.
- **Nenhuma manipulação manual do DOM** (ex. 54). Não há `document.querySelector`, `createElement`, `append` nem `innerHTML` para montar a tela — só JSX.
- **Fragment na raiz** (ex. 21). O componente devolve `<>...</>` em vez de uma `div` extra, porque cabeçalho, menu, `main` e rodapé são irmãos.
- **`main` com `className="app"`** (ex. 23 e 35) e cabeçalho, menu e rodapé alinhados ao mesmo container pelo CSS.
- **Dados em constantes** (ex. 43, 49, 51). Como a aula não usa `useState`, tudo é fixo; por isso os cards mostram 2 alunos, 2 cursos, 3 matrículas e 3 usuários, igual ao resultado esperado do exercício 75.
- **`key` em todas as listas** (ex. 48), usando o `id` de cada registro.
- **Mobile-first** (ex. 38 a 40): o grid começa em 1 coluna e passa a 2 em `768px` e a 4 em `1024px`.

## Testes feitos

- `npm run build` conclui sem erros e gera `dist/` (HTML, CSS e JS).
- Página aberta em `320px`, `768px` e `1024px`: sem rolagem horizontal; o grid de cards fica com 1, 2 e 4 colunas.
- Console do navegador sem erros ou avisos do React.

## Respostas

### Node.js e npm (1 a 3)

**1.** O Node.js executa as ferramentas de desenvolvimento fora do navegador: o `npm` (que instala os pacotes) e o `Vite` (que transforma o JSX e serve a aplicação durante o desenvolvimento).

**2.** Não. Não estamos construindo um back-end: não há servidor de API nem banco de dados. O Node é usado apenas como ambiente das ferramentas.

**3.** O npm é o gerenciador de pacotes do Node: instala, atualiza e remove dependências (`npm install`), guarda as versões no `package.json`/`package-lock.json` e executa os scripts do projeto (`npm run dev`, `npm run build`).

### package.json (9 e 10)

**9.1** `scripts` são atalhos de comandos: cada nome (`dev`, `build`, `preview`, `lint`) aponta para um comando que o npm executa.

**9.2** Em `dependencies` ficam os pacotes usados pela aplicação em produção (`react`, `react-dom`); em `devDependencies`, os usados só no desenvolvimento (`vite`, `@vitejs/plugin-react`, `oxlint`).

**10.** O npm lê a chave `dev` de `scripts` e executa o comando `"vite"`, encontrando o executável dentro de `node_modules/.bin`. Por isso `npm run dev` inicia o Vite sem precisar digitar o caminho completo.

### index.html e main.jsx (11 a 13)

**11.** A `div id="root"` é o ponto de montagem: é o único elemento da página em que o React escreve. Todo o resto da interface é criado por componentes dentro dela.

**12.** O `main.jsx` procura a `#root` no `index.html` com `document.getElementById("root")`, cria a raiz do React com `createRoot()` e renderiza o `<App />` dentro dela. Sem o `index.html` não haveria onde montar; sem o `main.jsx` o `#root` ficaria vazio.

**13.** Porque o JSX trata nomes em minúscula como tags HTML nativas (`div`, `h1`). A letra maiúscula indica que é um **componente** React (uma função que devolve JSX).

### Atualização automática (16)

**16.** O **Vite**, com HMR (*Hot Module Replacement*) e o Fast Refresh do React: ao salvar o arquivo, o módulo alterado é enviado ao navegador e a tela é atualizada sem recarregar a página inteira.

### JSX (19, 21 a 23)

**19.** As chaves `{ }` delimitam **expressões JavaScript** dentro do JSX: variáveis, contas, chamadas de função e operadores. O React calcula o valor e o insere como texto ou como elemento na interface.

**21.** O Fragment (`<>...</>`) agrupa vários elementos **sem criar um nó extra no DOM**. Assim o componente pode devolver irmãos (cabeçalho, menu, main, rodapé) sem uma `div` desnecessária que quebraria o layout ou a semântica.

**22.** O código está errado porque devolve **dois elementos irmãos sem um pai**. Correção:

```jsx
return (
  <>
    <h1>Sistema</h1>
    <p>Acadêmico</p>
  </>
);
```

**23.** `class` é palavra reservada em JavaScript e não pode ser usada como nome de atributo no JSX. O React usa **`className`**, que é convertido para o atributo `class` do HTML final.

### SPA (26)

**26.** Nas aulas anteriores cada tela era um arquivo HTML próprio, ligado por links que recarregavam a página. Agora é uma **SPA**: existe um único `index.html`, e as telas (dashboard, alunos, cursos...) são componentes renderizados dentro da mesma página, sem recarregar. Isso é o que permite manter o estado e dar a sensação de aplicação.

### Aulas 06 e 07 (40)

Continuam sendo usados: **CSS externo** (agora importado pelo JSX), **variáveis CSS**, **Flexbox** (menu e cabeçalho), **Grid** (cards), **mobile-first** e **media queries** (breakpoints em `768px` e `1024px`). O React não substitui o CSS: só muda a forma de gerar o HTML.

### Listas e map() (47, 48)

**47.1** `map()` percorre o array e devolve um **novo array** com o resultado da função aplicada a cada item. Aqui ele transforma cada aluno em um `<li>`.

**47.2** Não. `map()` não altera o array original; ele cria outro array (`push`, `splice` e `sort` é que modificam).

**47.3** Para cada aluno, retorna um elemento JSX `<li key={aluno.id}>{aluno.nome}</li>`.

**48.** A `key` é um identificador **único e estável** de cada item da lista. O React a usa para saber qual item foi adicionado, removido ou alterado, atualizando só o necessário e preservando o estado de cada elemento. Sem `key`, o React avisa no console e pode reaproveitar o nó errado.

### Condicional (53)

**53.** O **operador ternário**: `condição ? valorSeVerdadeiro : valorSeFalso`.

### DOM x JSX (54, 55)

**54.** Na Aula 10 o HTML era montado **à mão**, criando elementos e inserindo no DOM com `createElement`, `append` e `innerHTML`. Agora a tela é **descrita** em JSX e o React se encarrega de criar e atualizar o DOM.

**55.** No modo imperativo são três passos (`createElement`, definir `textContent`, inserir). No JSX basta declarar `<h2>Alunos</h2>`: o React compara o resultado com o DOM atual e aplica só as diferenças.

### Testes de erro (56 a 61, 67 a 71)

**56.** Com `class="card"`, o React mostra no console *Invalid DOM property `class`. Did you mean `className`?* e o estilo não é aplicado. Correção: `className="card"`.

**57.** `<input>` sem fechar gera erro de sintaxe no JSX: todo elemento precisa ser fechado, mesmo os vazios (`<input />`).

**58.** Sem chaves, o JSX entende `totalAlunos` como **texto literal** e escreve a palavra na tela. Com `{totalAlunos}`, ele calcula a expressão e mostra o número.

**59.** A convenção é **PascalCase** (primeira letra maiúscula) para componentes: `App`, `Dashboard`, `ListaAlunos`. Em minúscula, `app` seria tratado como tag HTML e não renderizaria.

**60 e 61.** As informações de erro aparecem em dois lugares: no **console do DevTools** do navegador (erros de JavaScript e avisos do React) e no **terminal onde o Vite está rodando** (erros de compilação/JSX). O Vite também mostra um *overlay* vermelho na página.

**63.1** `dist/` é a **saída do build**: os arquivos otimizados e minificados (HTML, CSS e JS) prontos para publicar em um servidor.

**63.2** Não. `dist/` é gerada automaticamente e não deve ser editada à mão: qualquer alteração se perde no próximo build. O desenvolvimento acontece em `src/`.

**65.** `npm install` — recria a `node_modules` a partir do `package.json`.

**66.** `npm run dev`.

**67.** Dois elementos irmãos sem pai (o `<h1>` e o `<p>`). Solução: envolver em um Fragment `<>...</>` ou em uma `div`.

**68.** Trocar `class` por `className`.

**69.** Porque `nome` está sem chaves: aparece a palavra "nome", não o valor da variável. Correção: `{nome}`.

**70.** Falta a `key` no `<li>`: `<li key={aluno.id}>`.

**71.** Verificar se o terminal está **na pasta do projeto**, onde fica o `package.json`. Se estiver em outra pasta, o Vite não encontra o projeto (erro do tipo `Could not read package.json` / `ENOENT`).

### Questões teóricas (72)

1. **SPA** — *Single Page Application*: aplicação de página única, em que o navegador carrega um HTML e o JavaScript troca o conteúdo.
2. **MPA x SPA** — na MPA cada link carrega um documento novo do servidor; na SPA o documento é carregado uma vez e as telas são trocadas no cliente, sem recarregar.
3. **React** — biblioteca JavaScript para construir interfaces a partir de componentes.
4. **React substitui JavaScript?** Não. React é escrito em JavaScript e depende dele; só oferece uma forma declarativa de descrever a interface.
5. **Componente** — função que devolve JSX e representa uma parte reutilizável da interface.
6. **Node.js nesta aula** — executa o npm e o Vite; não é o back-end da aplicação.
7. **npm** — gerenciador de pacotes do Node: instala dependências e executa scripts.
8. **package.json** — identidade do projeto, scripts, dependências e versões.
9. **node_modules** — pasta onde os pacotes são instalados; gerada por `npm install` e não versionada.
10. **Vite** — servidor de desenvolvimento com HMR e ferramenta de build.
11. **npm run dev** — inicia o servidor de desenvolvimento do Vite.
12. **index.html** — o único documento HTML da SPA; contém a `#root` e carrega o `main.jsx`.
13. **root** — elemento onde o React monta a aplicação.
14. **main.jsx** — ponto de entrada: cria a raiz com `createRoot` e renderiza o `App`.
15. **App.jsx** — componente raiz, que descreve a tela inteira.
16. **JSX** — sintaxe semelhante a HTML usada dentro do JavaScript; o Vite a transforma em chamadas React.
17. **className** — porque `class` é palavra reservada em JavaScript; o React converte `className` no atributo `class`.
18. **Fragment** — agrupar elementos sem criar um nó extra no DOM.
19. **Variável em JSX** — entre chaves: `{variavel}`.
20. **key** — identifica cada item de uma lista para o React atualizar só o que mudou.
21. **map()** — percorre o array e devolve um novo array de elementos JSX, um por item.
22. **React elimina o CSS?** Não; o CSS continua necessário (aqui, `App.css` e `index.css`).
23. **Flexbox e Grid continuam válidos?** Sim, são CSS puro e funcionam igual no React.
24. **Por que não usamos useState?** Porque nesta aula os dados são fixos (constantes e arrays); `useState` serve para valores que mudam durante o uso.
25. **Evolução da Aula 13** — pelo encadeamento da disciplina, o próximo passo é o **estado** com `useState`: dados que mudam, formulários e eventos (cadastrar, remover, filtrar) dentro do React.
