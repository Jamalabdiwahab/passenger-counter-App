const countEl = document.getElementById("count-el");
const saveEl=document.getElementById("save-el");
const preventZero=document.getElementById("preventZero");

console.log(preventZero);

let count=0;

function increment() {

    count+=1;
    countEl.innerText=count;
}

function save(){
    let countedPeople=count;
    console.log(countedPeople);
    if(countedPeople>0){
        saveEl.textContent+=countedPeople+" - ";
        count=0;
        countEl.textContent=count
        preventZero.textContent=""
    }else{
        preventZero.textContent="You can not save 0";
    }
}
