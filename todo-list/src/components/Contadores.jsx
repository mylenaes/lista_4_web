export default function Contadores({ total, concluidas }) {
  const pendentes = total - concluidas;

  return (
    <div className="contadores">
      <div className="contador-card">
        <div className="numero">{total}</div>
        <div className="rotulo">Total</div>
      </div>

      <div className="contador-card destaque">
        <div className="numero">{concluidas}</div>
        <div className="rotulo">Concluídas</div>
      </div>

      <div className="contador-card">
        <div className="numero">{pendentes}</div>
        <div className="rotulo">Pendentes</div>
      </div>
    </div>
  );
}