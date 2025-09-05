let bikes = ["Hero", "Honda", "Bajaj", "Suzuki", "Yamaha"];
let person = {
    name: "Rahul",
    age: 25,
    gender: "Male",
};
let todos = [{
        todo: "Attending CCBP sessions",
        todoStatus: "Completed",
    },
    {
        todo: "Completing practice sets",
        todoStatus: "Not Completed",
    },
    {
        todo: "Asking doubts",
        todoStatus: "Completed",
    },
];
 let strings = [bikes,person,todos];
 jsoncontainer = document.getElementById("jsonContainer");

 function createandappenditem(item){
    let stringifieditem= JSON.stringify(item);
    let p_element= document.createElement("p");
    p_element.textContent=stringifieditem;
    p_element.style.backgroundColor = "#f3f3f3";
    p_element.style.borderRadius = "6px";
    p_element.classList.add("m-2");
    jsoncontainer.appendChild(p_element);

 }
 
 
 for(let item of strings){

    createandappenditem(item);

 }
    