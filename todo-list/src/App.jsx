import { useState, useEffect } from "react";

import Contadores from "./components/Contadores";
import FormularioNovaTarefa from "./components/FormularioNovaTarefa";
import Filtros from "./components/Filtros";
import ListaTarefas from "./components/ListaTarefas";

import {
  carregarTarefas,
  salvarTarefas,
  gerarId,
} from "./utils/storage";

import "./styles/global.css";

export default function App() {
  const [tarefas, setTarefas] = useState(carregarTarefas);
  const [filtro, setFiltro] = useState("todas");

  useEffect(() => {
    salvarTarefas(tarefas);
  }, [tarefas]);

  function adicionarTarefa(texto) {
    const nova = {
      id: gerarId(),
      texto,
      concluida: false,
      criadaEm: Date.now(),
    };

    setTarefas((prev) => [nova, ...prev]);
  }

  function alternarTarefa(id) {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, concluida: !t.concluida }
          : t
      )
    );
  }

  function atualizarTarefa(id, novoTexto) {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, texto: novoTexto }
          : t
      )
    );
  }

  function deletarTarefa(id) {
    setTarefas((prev) =>
      prev.filter((t) => t.id !== id)
    );
  }

  function limparConcluidas() {
    setTarefas((prev) =>
      prev.filter((t) => !t.concluida)
    );
  }

  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === "pendentes") return !t.concluida;
    if (filtro === "concluidas") return t.concluida;
    return true;
  });

  const totalConcluidas = tarefas.filter(
    (t) => t.concluida
  ).length;

  return (
    <div className="app-container">
      <header className="cabecalho">
        <h1>
          ✿ Lista de <span>Tarefas</span>
        </h1>

        <p>Organize seu dia com carinho 🌸</p>
      </header>

      <Contadores
        total={tarefas.length}
        concluidas={totalConcluidas}
      />

      <FormularioNovaTarefa
        onAdicionar={adicionarTarefa}
      />

      <Filtros
        filtroAtivo={filtro}
        onMudar={setFiltro}
      />

      <ListaTarefas
        tarefas={tarefasFiltradas}
        onToggle={alternarTarefa}
        onAtualizar={atualizarTarefa}
        onDeletar={deletarTarefa}
      />

      {totalConcluidas > 0 && (
        <div className="rodape-lista">
          <div>
            {totalConcluidas} tarefa
            {totalConcluidas > 1 ? "s" : ""} concluída
            {totalConcluidas > 1 ? "s" : ""}
          </div>

          <button
            className="btn-limpar"
            onClick={limparConcluidas}
          >
            Limpar concluídas
          </button>
        </div>
      )}
    </div>
  );
}