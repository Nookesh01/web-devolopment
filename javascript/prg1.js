let h1element=document.createElement("h1");
let h2element=document.createElement("h2");
h1element.textContent = "i am h1 element";
h2element.textContent = "i am h1 element";
document.body.appendChild(h1element);//this is coming at last place

//adding into existing element
let containerelement = document.getElementById("h2element");
containerelement.appendChild(h2element);

//addingeventlisteners dynamically
let  buttonelement = document.createElement("button");
buttonelement.textContent= "button";
document.getElementById("container").appendChild(buttonelement);
let h3Element=document.getElementById("h3element");
buttonelement.onclick = function(){
  buttonelement.textContent = "new button name";
  buttonelement.classList.add("btn1");
}

let inputelement = document.createElement("input");
inputelement.type="checkbox";
inputelement.id = "checkboxid";
let labelelement = document.createElement("label");
labelelement.htmlFor = "checkboxId";
labelelement.textContent= "graduated";
document.body.appendChild(inputelement);
document.body.appendChild(labelelement);





