let count = 0;

const input = document.getElementById("textInput");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");
const showBtn = document.getElementById("showBtn");



let index = 0;
const colors = ["lightblue", "lightgreen", "lightcoral"];

function changeColor() {
  document.body.style.backgroundColor=colors[index];
  index = (index + 1) % colors.length;
}

function displayText() {
  const input = document.getElementById("textInput").value;
  const area = document.getElementById("outputArea");

  if (input.trim() !=="") {
    area.textContent = input;
  }else{
    alert("入力値が空です");
  }

area.classList.toggle("highlight");
}

let addCount = 0 ;

function addRow(){
  const input = document.getElementById("textInput").value;
  const tbody = document.getElementById("tableBody");

  if (input.trim() === "") {
    alert("入力値が空です");
    return;
  }

 
  const tr = document.createElement("tr");

  const tdText = document.createElement("td");
  tdText.textContent = input;

  const tdBtn = document.createElement("td");
  const btn = document.createElement("button");
  btn.textContent = "削除";

  btn.addEventListener("click", () => {
    tr.remove();
    addCount--;
    if (addCount < 3) {
      showBtn.style.display = "inline-block";
  };
});

  tdBtn.appendChild(btn);

 
  tr.appendChild(tdText);
  tr.appendChild(tdBtn);


  tbody.appendChild(tr);

  document.getElementById("textInput").value = "";

  addCount++;

  if (addCount >= 3) {
    showBtn.style.display = "none";
  }

  if (tableBody.children.length>3){
    tableBody.removeChild(tableBody.firstChild);
  }

}

for(let i=1; i<=5; i++){
  console.log(i);
}
