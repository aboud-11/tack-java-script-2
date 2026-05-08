let form=document.getElementById("form");
let list=document.getElementById("result");
let task=document.getElementById("name");

form.addEventListener('submit', function(event) {
    event.preventDefault();

    let li = document.createElement('li');
    li.textContent=task.value;

    let deleteBtn=document.createElement("button");
    deleteBtn.textContent="Delete";
    deleteBtn.classList.add("delete-btn");

    let checkBtn=document.createElement("button");
    checkBtn.textContent="Check";
    checkBtn.classList.add("check-btn");

    if(task.value!=''){
        list.appendChild(li);
        li.appendChild(deleteBtn);
        li.appendChild(checkBtn);
        task.value='';
    }

    deleteBtn.addEventListener('click', function() {
        list.removeChild(li);
    });

    checkBtn.addEventListener('click', function() {
        li.classList.toggle("checked");
    });
  
});

function clearAll(){
    list.innerHTML='';
}

