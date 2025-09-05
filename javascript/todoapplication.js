let todoitemslist = document.getElementById("todoitemscontainer");
let addTodoButton = document.getElementById("addtobutton");
let todoList = [
  {
    text: "Learn HTML",
    uniqueNo: 1
  },
  {
    text: "Learn CSS",
    uniqueNo: 2
  },
  {
    text: "Learn JavaScript",
    uniqueNo: 3
  }
];

  let todosCount = todoList.length;

function onTodoStatusChange(checkboxId, labelId) {
  let checkboxElement = document.getElementById(checkboxId);
  let labelElement = document.getElementById(labelId);
  labelElement.classList.toggle('checked');
}

function onDeleteTodo(todoId) {
  let todoElement = document.getElementById(todoId);

  todoitemslist.removeChild(todoElement);
}


  function createandappend(todo){
    let todoId = 'todo' + todo.uniqueNo;
    let checkboxId = 'checkbox' + todo.uniqueNo;
    let labelId = 'label' + todo.uniqueNo;

    let todoElement = document.createElement("li");
    todoElement.classList.add("todoitem","d-flex","flex-row");
    todoElement.id = todoId;
    todoitemslist.appendChild(todoElement);
   
    let inputElement = document.createElement("input");
    inputElement.type ="checkbox";
    inputElement.id = checkboxId;
    inputElement.classList.add("checkbox-input");
    todoElement.appendChild(inputElement);
    inputElement.onclick = function() {
      onTodoStatusChange(checkboxId, labelId);
    }

    let labelcontainer = document.createElement("div");
    labelcontainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelcontainer);

    let labelElement= document.createElement("label");
    labelElement.htmlFor= "checkboxId ";
    labelElement.classList.add("checkbox-label");
    labelcontainer.appendChild(labelElement);
    labelElement.textContent = todo.text;
    labelElement.id=labelId;


    let deleteIconContainer = document.createElement("div");
    deleteIconContainer.classList.add("delete-icon-container");
    labelcontainer.appendChild(deleteIconContainer);
  
    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");
    deleteIcon.onclick = function () {
      onDeleteTodo(todoId);
    };
    deleteIconContainer.appendChild(deleteIcon);

  }

  for (let todo of todoList) {
    createandappend(todo);
  }

  function onAddTodo() {
    let userInputElement = document.getElementById("userinputid");
    let userInputValue = userInputElement.value;
  
    if(userInputValue === ""){
      alert("Enter Valid Text");
      return;
    }
  
    todosCount = todosCount + 1;
  
    let newTodo = {
      text: userInputValue,
      uniqueNo: todosCount
    };
  
    createandappend(newTodo);
    userInputElement.value = "";
  }
  
  addTodoButton.onclick = function(){
    onAddTodo();
  }
