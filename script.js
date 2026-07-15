let counterTask = 0;

const inputTaskText = document.getElementById("task-input");
const listTask = document.getElementById("container-list");
const btnAddNewTask = document.getElementById("btn");
const numberOfTask = document.getElementById("remaining-task");



function addNewTask(currentInputTextTask){
    const divElement  = document.createElement("div");
    const checkboxElement = document.createElement("input");
    const textTask = document.createElement("p");
    const buttonDeleteTask = document.createElement("button");

    divElement.classList.add("task-item");

    checkboxElement.type = "checkbox";
    checkboxElement.name = "finished-task"


    textTask.classList.add("text-task");
    buttonDeleteTask.classList.add("btn-delete");

    listTask.appendChild(divElement);
    divElement.appendChild(checkboxElement);
    divElement.appendChild(textTask);
    divElement.appendChild(buttonDeleteTask);

    textTask.textContent = currentInputTextTask;
    buttonDeleteTask.textContent = "X";

    //Do a -1 when click on the checkbox
    checkboxElement.addEventListener("change", function(){
        if(event.target.checked){
            counterTask--;
            numberOfTask.innerHTML = counterTask;
        }else {
            counterTask++;
            numberOfTask.innerHTML = counterTask;
        }

        return counterTask;
    })

    //Delete the task when needed
    buttonDeleteTask.addEventListener("click", function(){
        divElement.remove();

        counterTask--;
        numberOfTask.innerHTML = counterTask;

        return counterTask;
    })
}

function resetInputText(){
    document.getElementById("task-input").value = "";
}

btnAddNewTask.addEventListener("click", function(){
    const currentInputTextTask = inputTaskText.value;

    if (currentInputTextTask != ""){
        addNewTask(currentInputTextTask);

        counterTask++;

        numberOfTask.innerHTML = counterTask;

        resetInputText();

        document.getElementById("task-input").focus();

    }else {
        console.log("je dois ajouter une solution");
    }
    

    return counterTask;
})