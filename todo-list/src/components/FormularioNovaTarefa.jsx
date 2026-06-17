import { useState } from "react";

export default function FormularioNovaTarefa({ onAdicionar }) {
  const [texto, setTexto] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const limpo = texto.trim();

    if (!limpo) return;

    onAdicionar(limpo);
    setTexto("");
  }

  return (
    <form className="formulario-nova" onSubmit={handleSubmit}>
      <input
        className="input-tarefa"
        type="text"
        placeholder="Adicionar nova tarefa..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button className="btn-adicionar" type="submit">
        + Adicionar
      </button>
    </form>
  );
}