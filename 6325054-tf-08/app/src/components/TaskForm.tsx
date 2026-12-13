import { useState } from "react";

type Props = {
  onAdd: (name: string) => void;
};

export function TaskForm({ onAdd }: Props) {
  const [inputValue, setInputValue] = useState("");

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(event.target.value);
  }

  function handleAdd() {
    if (inputValue.trim() === "") {
      return;
    }
    onAdd(inputValue.trim());
    setInputValue("");
  }

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Nome da task"
      />
      <button type="button" onClick={handleAdd}>
        Adicionar
      </button>
    </div>
  );
}
