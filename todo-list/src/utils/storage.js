const CHAVE_STORAGE = "tarefas_app";

export function carregarTarefas() {
  try {
    const dados = localStorage.getItem(CHAVE_STORAGE);
    return dados ? JSON.parse(dados) : [];
  } catch {
    return [];
  }
}

export function salvarTarefas(tarefas) {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(tarefas));
}

export function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}