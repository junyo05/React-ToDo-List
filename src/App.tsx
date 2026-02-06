import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";
// import { finished } from "stream";

type Priority = "Urgente" | "Moyenne" | "Basse";

type todo = {
  id: number;
  text: string;
  priority: Priority;
};

function App() {
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState<Priority>("Moyenne");

  const savedTodo = localStorage.getItem("todos");
  const initialTodos = savedTodo ? JSON.parse(savedTodo) : [];
  const [todos, setTodos] = useState<todo[]>(initialTodos);
  const [filter, setFilter] = useState<Priority | "Tous">("Tous");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    // fonction de creation des element de la liste, si l'input n'est pas vide, on cree un todo, on prend le nouveau todo puis on l'ajout dans un tableau(newTodos) de facon a ce qu'il soit ajouter avant de rajouter les todos suivant comme ca on ecrase pas les infos
    if (input.trim() == "") {
      return;
    }

    const newTodo: todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority,
    };

    const newTodos = [newTodo, ...todos];
    setTodos(newTodos);
    setInput("");
    setPriority("Basse");
    //console.log(newTodos);
  }

  let filteredTodos: todo[] = [];

  if (filter == "Tous") {
    filteredTodos = todos;
  } else {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    filteredTodos = todos.filter((todo) => todo.priority == filter);
  }

  const urgentCount = todos.filter((t) => t.priority === "Urgente").length;
  const urgentMeduim = todos.filter((t) => t.priority === "Moyenne").length;
  const urgentLow = todos.filter((t) => t.priority === "Basse").length;
  const totalCount = todos.length;

  function deleteTodo(id: number) {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  }

  const [selectedTodos, setSelectedTodos] = useState<number[]>([]);

  function toggleSelectedTodo(id: number) {
    if (selectedTodos.includes(id)) {
      setSelectedTodos(selectedTodos.filter((selectedId) => selectedId !== id));
    } else {
      setSelectedTodos([...selectedTodos, id]);
    }
  }

  function finishSelected() {
    const newTodos = todos.filter((todo) => !selectedTodos.includes(todo.id));
    setTodos(newTodos);
    setSelectedTodos([]);
  }

  return (
    <div className="flex justify-center min-h-screen bg-base-200">
      <div className="w-2/3 flex flex-col gap-4 my-15 bg-base300 p-5 rounded-2xl">
        {/* cette div sera le formulaie */}
        <div className="flex gap-4">
          <input
            type="text"
            className="input w-full"
            placeholder="Ajouter une taches"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <select
            className="select w-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>

          <button className="btn btn-primary" onClick={addTodo}>
            Ajouter
          </button>
        </div>

        {/* ici on va gerer les boutons */}
        <div className="space-y-2 flex-1 h-fit">
          <div className="flex item-center justify-between">
            <div className="flex flex-wrap gap-4">
              <button
                className={`btn btn-soft ${filter == "Tous" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Tous")}
              >
                Tous ({totalCount})
              </button>

              <button
                className={`btn btn-soft ${filter == "Urgente" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Urgente")}
              >
                Urgent ({urgentCount})
              </button>

              <button
                className={`btn btn-soft ${filter == "Moyenne" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Moyenne")}
              >
                Moyenne ({urgentMeduim})
              </button>

              <button
                className={`btn btn-soft ${filter == "Basse" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Basse")}
              >
                Basse ({urgentLow})
              </button>
            </div>
            {/* finir les taches  */}
            <button
              className="btn btn-primary"
              disabled={selectedTodos.length == 0}
              onClick={finishSelected}
            >
              finir la selection ({selectedTodos.length})
            </button>
          </div>

          {/* ici on gere l'affichage  */}
          <div>
            {filteredTodos.length > 0 ? (
              <ul className="divide-y divide-primary/20">
                {filteredTodos.map((todo) => (
                  <li key={todo.id}>
                    <TodoItem
                      Todo={todo}
                      isSelected={selectedTodos.includes(todo.id)}
                      onDelete={() => deleteTodo(todo.id)}
                      onToggleSelect={toggleSelectedTodo}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex justify-center items-center flex-col p-5">
                <div>
                  <Construction
                    strokeWidth={1}
                    className="w-40 h-40 text-primary"
                  />
                </div>
                <p className="text-sm">Aucune tache a faire pour le moment</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
