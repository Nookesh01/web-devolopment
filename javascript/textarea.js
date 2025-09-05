let userinput = document.getElementById("message");
let buttonElement = document.getElementById("savebutton");
let h1element = document.getElementById("h1-element");

buttonElement.onclick= function(){
    let userEnteredText = userinput.value;
    localStorage.setItem("userEnteredText", userEnteredText);
};
let storedUserInputValue = localStorage.getItem("userEnteredText");

if (storedUserInputValue === null) {
  userinput.value = "";
}
else {
  userinput.value = storedUserInputValue;
  //h1element.textContent= storedUserInputValue;
}