// ============================================================
// App.jsx - Primeira versão React do Sistema de Gerenciamento Acadêmico
// Atividade Prática - Aula 12 (SPA, React, Vite e JSX)
//
// Exercícios 15 a 58: estrutura, JSX, className, Fragment,
// expressões JavaScript, CSS, listas com map() e key.
//
// Regra da aula: NENHUMA manipulação manual do DOM
// (sem document.querySelector, createElement, append ou innerHTML).
// A interface é descrita em JSX e o React atualiza a tela.
// ============================================================

// (34) Importação do CSS do componente
import "./App.css";

// ------------------------------------------------------------
// DADOS (exercícios 17, 18, 20, 43, 49, 51 e 52)
// Nesta aula os dados ficam em constantes e arrays JavaScript.
// Na Aula 13 eles passam a vir de useState.
// ------------------------------------------------------------

// (17) Variável exibida com { }
const nomeSistema = "Sistema de Gerenciamento Acadêmico";

// (18) Número exibido e usado em expressão
const anoLetivo = 2026;

// (20) Objeto exibido com acesso a propriedade
const instituicao = {
  nome: "Faculdade Exemplo",
  cidade: "Cuiabá"
};

// (43) Array de alunos
const alunos = [
  {
    id: 1,
    nome: "Ana Souza",
    curso: "ADS"
  },
  {
    id: 2,
    nome: "Carlos Silva",
    curso: "CC"
  }
];

// (49) Array de cursos
const cursos = [
  {
    id: 1,
    nome: "ADS"
  },
  {
    id: 2,
    nome: "Ciência da Computação"
  }
];

const matriculas = [
  {
    id: 1,
    aluno: "Ana Souza",
    curso: "ADS",
    status: "ativa"
  },
  {
    id: 2,
    aluno: "Carlos Silva",
    curso: "CC",
    status: "ativa"
  },
  {
    id: 3,
    aluno: "Mariany Santos",
    curso: "ES",
    status: "trancada"
  }
];

// (51) Objeto de usuário logado
const usuario = {
  nome: "Administrador",
  perfil: "Administrador"
};

const usuarios = [
  {
    id: 1,
    nome: "Administrador",
    perfil: "Administrador"
  },
  {
    id: 2,
    nome: "Secretaria",
    perfil: "Secretaria"
  },
  {
    id: 3,
    nome: "Coordenação",
    perfil: "Coordenação"
  }
];

// (52) Booleano usado no conteúdo condicional
const sistemaAtivo = true;

// ------------------------------------------------------------
// COMPONENTE APP (exercícios 13, 14, 15 e 42)
// O nome começa com letra maiúscula: é assim que o React
// diferencia um componente de uma tag HTML comum.
// ------------------------------------------------------------
function App() {
  // (28) e (44) Os totais são derivados dos arrays: nunca ficam
  // desatualizados e não precisam ser digitados à mão.
  const totalAlunos = alunos.length;
  const totalCursos = cursos.length;
  const totalMatriculas = matriculas.length;
  const totalUsuarios = usuarios.length;

  // (21) Fragment: agrupa vários elementos sem criar uma div extra.
  return (
    <>
      {/* (24) Cabeçalho */}
      <header className="cabecalho">
        <h1>{nomeSistema}</h1>
        <p>Projeto Integrador</p>
        <p className="instituicao">
          {instituicao.nome} — {instituicao.cidade}
        </p>
      </header>

      {/* (25) Navegação: um único HTML, sem páginas separadas */}
      <nav className="navegacao">
        <ul className="menu">
          <li>
            <a href="#dashboard">Dashboard</a>
          </li>
          <li>
            <a href="#alunos">Alunos</a>
          </li>
          <li>
            <a href="#cursos">Cursos</a>
          </li>
          <li>
            <a href="#matriculas">Matrículas</a>
          </li>
          <li>
            <a href="#usuarios">Usuários</a>
          </li>
        </ul>
      </nav>

      {/* (23) className, e não class */}
      <main className="app">
        {/* (27) Dashboard */}
        <section id="dashboard" className="dashboard">
          <h2>Dashboard</h2>

          {/* (18) e (19) Expressões JavaScript dentro de chaves */}
          <p className="ano-letivo">
            Ano letivo: {anoLetivo} · Próximo ano: {anoLetivo + 1}
          </p>

          {/* (33) Os quatro cards agrupados em um grid */}
          <div className="dashboard-grid">
            {/* (29) Card de Alunos */}
            <article className="card">
              <h3>Alunos</h3>
              <strong>{totalAlunos}</strong>
            </article>

            {/* (30) Card de Cursos */}
            <article className="card">
              <h3>Cursos</h3>
              <strong>{totalCursos}</strong>
            </article>

            {/* (31) Card de Matrículas */}
            <article className="card">
              <h3>Matrículas</h3>
              <strong>{totalMatriculas}</strong>
            </article>

            {/* (32) Card de Usuários */}
            <article className="card">
              <h3>Usuários</h3>
              <strong>{totalUsuarios}</strong>
            </article>
          </div>

          {/* (51) Objeto de usuário e (52) conteúdo condicional */}
          <p className="situacao">
            Usuário: {usuario.nome} ({usuario.perfil}) ·{" "}
            {sistemaAtivo ? "Sistema ativo" : "Sistema indisponível"}
          </p>
        </section>

        {/* (45) e (46) Lista de alunos com map() e key */}
        <section id="alunos" className="painel">
          <h2>Lista de Alunos</h2>

          <p className="destaque">
            Primeiro aluno: {" "}
            {alunos[0].nome}
          </p>

          <ul className="lista">
            {alunos.map((aluno) => (
              <li key={aluno.id}>
                {aluno.nome} — {aluno.curso}
              </li>
            ))}
          </ul>
        </section>

        {/* (50) Lista de cursos com map() e key */}
        <section id="cursos" className="painel">
          <h2>Lista de Cursos</h2>

          <ul className="lista">
            {cursos.map((curso) => (
              <li key={curso.id}>{curso.nome}</li>
            ))}
          </ul>
        </section>

        <section id="matriculas" className="painel">
          <h2>Matrículas</h2>

          <ul className="lista">
            {matriculas.map((matricula) => (
              <li key={matricula.id}>
                {matricula.aluno} — {matricula.curso} ({matricula.status})
              </li>
            ))}
          </ul>
        </section>

        <section id="usuarios" className="painel">
          <h2>Usuários</h2>

          <ul className="lista">
            {usuarios.map((item) => (
              <li key={item.id}>
                {item.nome} — {item.perfil}
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* (41) Rodapé */}
      <footer className="rodape">
        <p>Sistema Acadêmico · {anoLetivo}</p>
      </footer>
    </>
  );
}

// (15) Exportação padrão: o main.jsx importa este componente.
export default App;
