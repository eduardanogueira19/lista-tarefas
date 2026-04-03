let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];


function adicionarTarefa() {
    const inputTarefa = document.getElementById("inputTarefa")
    let tarefa = inputTarefa.value.trim()

    const mensagem = document.getElementById("mensagem")

    if (tarefa == "") {
        let mensagemErro = "Digite uma tarefa para adicioná-la a sua lista!"
        mensagem.textContent = mensagemErro
    } else {
        let mensagemSucesso = "Tarefa adicionada com sucesso!"
        mensagem.textContent = mensagemSucesso
        tarefas.push(tarefa)
        salvarTarefas()
        renderizarTarefas()
        
        limparOnOff()
    }

    inputTarefa.value = ""
}

function renderizarTarefas() {
    const listaTarefas = document.getElementById("listaTarefas")
    listaTarefas.innerHTML = ""

    
    for (let i = 0; i < tarefas.length; i++){
        let novaTarefa = document.createElement("li")
        novaTarefa.textContent = tarefas[i]
        let botaoRemover = document.createElement("button")
        botaoRemover.className = "remover"
        botaoRemover.textContent = "Remover"
        botaoRemover.onclick = () => removerTarefa(i)

        let botaoEditar = document.createElement("button")
        botaoEditar.className = "editar"
        botaoEditar.textContent = "Editar"
        botaoEditar.onclick = () => editarTarefa(i)

        novaTarefa.appendChild(botaoRemover)
        novaTarefa.appendChild(botaoEditar)
        listaTarefas.appendChild(novaTarefa)
    }
}

function removerTarefa(i){
    tarefas.splice(i, 1)
    salvarTarefas()
    limparOnOff()
    renderizarTarefas()
}

function editarTarefa(i){
    let tarefaEditada = prompt("Edite a Tarefa: ")
    if (tarefaEditada.trim() !== ""){
        tarefas[i] = tarefaEditada
        salvarTarefas()
        renderizarTarefas()
    }
}

function limparLista(){
    tarefas.length = 0
    salvarTarefas()
    renderizarTarefas()
    const mensagem = document.getElementById("mensagem")
    mensagem.textContent = "Lista de tarefas limpa com sucesso!"

    limparOnOff()
   
        
}

function limparOnOff(){
    if (tarefas.length >= 1){
        document.getElementById("botao_limpar").style.display = "inline-block";
    } else {
        document.getElementById("botao_limpar").style.display = "none";
    }
}

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

window.onload = function () {
    renderizarTarefas();
    limparOnOff();
};

//Desafio: Fazer o botão limpar tudo aparecer apenas quando tiver pelo menos um item na lista