let arr = [1,3,5,"7",8,"9"];

let startindexelement = document.getElementById("input1");
let deletecountelement = document.getElementById("input2");
let itemtoaddelement = document.getElementById("input3");
let spanelement = document.getElementById("spanid");

function splice(){
   if(startindexelement.value === '')
   {
    alert("enter the start index");
   }
   if(deletecountelement.value === '')
   {
    deletecountelement.value =0;
   }

   let startindex = startindexelement.value;
   let deletecount = deletecountelement.value;
   let itemtoadd = itemtoaddelement.value;

   arr.splice(startindex,deletecount,itemtoadd);
   spanelement.textContent = JSON.stringify(arr);

}