import "./TodoForm.style.css"
import TextInput from "../TextInput";
import Button from "../Button";

function TodoForm({onSubmit}) {
  return (
    <form action={onSubmit} className="todo-form">
      <TextInput required placeholder="Digite o item que deseja adicionar" />
      <Button>Salvar item</Button>
    </form>
  );
}

export default TodoForm;
