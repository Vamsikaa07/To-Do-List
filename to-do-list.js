const toDoList = [{
  name:'wash clothes',
  dueDate: '2022-12-22'
}
];
toDO();
function toDO(){
let todoHTML = '';

for(let i = 0;i<toDoList.length;i++){
  const todoObject = toDoList[i];
  const name = todoObject.name;
  const dueDate = todoObject.dueDate;
  const HTML = `
  <div class="grids">
  <div>${name}</div>
  <div>${dueDate}</div>
  <button class="delete-button" onclick="toDoList.splice(${i},1);
  toDO();
  ">Delete</button>
  </div>`;
  todoHTML+=HTML;
}
document.querySelector('.js-todo-input').innerHTML=todoHTML;
}

function addToArray(){

 const inputElem= document.querySelector('.js-input-name');
 const name = inputElem.value;

 const dateElem = document.querySelector('.js-input-date');
 const dueDate = dateElem.value;

 toDoList.push({
    name: name,
    dueDate: dueDate
  });
inputElem.value ='';
toDO();
}