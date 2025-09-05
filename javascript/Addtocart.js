let userinputcontainer = document.getElementById("button-container");
userinputcontainer.classList.add("inputclass");

let inputElement=document.createElement("input");
inputElement.type="text";
inputElement.id="userinput";
inputElement.classList.add("input-element");
userinputcontainer.appendChild(inputElement);
inputElement.textContent="";

let buttonElement = document.createElement("input");
buttonElement.type = "button";
buttonElement.id="buttonid";
buttonElement.value= "Add";
buttonElement.classList.add("buttonclass");
userinputcontainer.appendChild(buttonElement);
buttonElement.onclick= function(){
   addintolist(inputElement,ullist);
}

let listcontainer = document.getElementById("list-container");
listcontainer.classList.add("listclass");
let ullist=document.createElement("ul");
listcontainer.appendChild(ullist);
ullist.classList.add("listclass");

function addintolist(inputElement,ullist){
    if (inputElement.textcontent === ""){
        return;
    }

    let listElement = document.createElement("li");
    listElement.textContent = inputElement.value;
    ullist.appendChild(listElement);
    inputElement.value=""

}






