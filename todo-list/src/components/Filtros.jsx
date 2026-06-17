export default function Filtros({ filtroAtivo, onMudar }) {
  const opcoes = [
    { valor: "todas", rotulo: "Todas" },
    { valor: "pendentes", rotulo: "Pendentes" },
    { valor: "concluidas", rotulo: "Concluídas" },
  ];

  return (
    <div className="filtros">
      {opcoes.map((op) => (
        <button
          key={op.valor}
          className={`btn-filtro ${filtroAtivo === op.valor ? "ativo" : ""}`}
          onClick={() => onMudar(op.valor)}
        >
          {op.rotulo}
        </button>
      ))}
    </div>
  );
}