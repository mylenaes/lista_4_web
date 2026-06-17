import { useState } from "react";
import {
  IconeCheck,
  IconeEditar,
  IconeDeletar,
} from "./Icones";

export default function ItemTarefa({
  tarefa,
  onToggle,
  onAtualizar,
  onDeletar,
}) {
  const [editando, setEditando] = useState(false);
  const [textoEdicao, setTextoEdicao] = useState(
    tarefa.texto
  );

  function salvarEdicao() {
    const limpo = textoEdicao.trim();

    if (!limpo) return;

    onAtualizar(tarefa.id, limpo);
    setEditando(false);
  }

  function cancelarEdicao() {
    setTextoEdicao(tarefa.texto);
    setEditando(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      salvarEdicao();
    }

    if (e.key === "Escape") {
      cancelarEdicao();
    }
  }

  return (
    <div
      className={`item-tarefa ${
        tarefa.concluida ? "concluida" : ""
      }`}
    >
      <div
        className={`checkbox-rosa ${
          tarefa.concluida ? "marcado" : ""
        }`}
        onClick={() => onToggle(tarefa.id)}
        role="checkbox"
        aria-checked={tarefa.concluida}
        tabIndex={0}
      >
        <IconeCheck />
      </div>

      {editando ? (
        <>
          <input
            className="input-edicao"
            value={textoEdicao}
            onChange={(e) =>
              setTextoEdicao(e.target.value)
            }
            onKeyDown={handleKeyDown}
            autoFocus
          />

          <button
            className="btn-salvar"
            onClick={salvarEdicao}
          >
            Salvar
          </button>

          <button
            className="btn-cancelar"
            onClick={cancelarEdicao}
          >
            ✕
          </button>
        </>
      ) : (
        <>
          <span className="texto-tarefa">
            {tarefa.texto}
          </span>

          <div className="acoes-item">
            <button
              className="btn-icone"
              onClick={() => setEditando(true)}
              title="Editar"
            >
              <IconeEditar />
            </button>

            <button
              className="btn-icone deletar"
              onClick={() => onDeletar(tarefa.id)}
              title="Excluir"
            >
              <IconeDeletar />
            </button>
          </div>
        </>
      )}
    </div>
  );
}