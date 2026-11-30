// encontrar o botão adicionar tarefa

const btnAddTask =document.querySelector('.app__button--add-task')
const formAdicionarTarefa = document.querySelector('.app__form--add-task')

btnAddTask.addEventListener('click', function(){
    formAdicionarTarefa.classList.toggle('hidden')
})