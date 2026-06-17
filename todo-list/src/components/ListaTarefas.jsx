import ItemTarefa from "./ItemTarefa";
import { IconeVazio } from "./Icones";

export default function ListaTarefas({
  tarefas,
  onToggle,
  onAtualizar,
  onDeletar,
}) {
  if (tarefas.length === 0) {
    return (
      <div className="lista-vazia">
        <div>
          <IconeVazio />
        </div>

        <p>Nenhuma tarefa aqui!</p>
      </div>
    );
  }

  return (
    <div>
      {tarefas.map((tarefa) => (
        <ItemTarefa
          key={tarefa.id}
          tarefa={tarefa}
          onToggle={onToggle}
          onAtualizar={onAtualizar}
          onDeletar={onDeletar}
        />
      ))}
    </div>
  );
}