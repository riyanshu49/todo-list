const input = document.getElementById('todo-input')
const addbtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

//try to local saved todo from localStorage(if any)  
const saved = localStorage.getItem('todos')
const todos = saved ? JSON.parse(saved) : [];

//saved todo array to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos))
}

function createTodoNode(todo, index) {
    const li = document.createElement('li')

    //checkbox totoggle completion
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;

        //TODO: visual feedback: strike-through when completed
        // textspan.style.textDecoration = todo.completed'line-through':"";
        saveTodos();
    })

    //text of todo
    const textspan = document.createElement("span")
    textspan.textContent = todo.text;
    textspan.style.margin = '0 8px'
    if (todo.completed) {
        textspan.style.textDecoration = 'line-through';
    }
        //add double-click event listner to edit todo  
        textspan.addEventListener("dbclick", () => {
            const newText = prompt("Edit todo", todo.text);
            if (newText !== null) {
                todo.text = newText.trim()
                textspan.textContent = todo.text;
                saveTodos();
            }
        })

        //delete todo button 
        const delBtn = document.createElement('button');
        delBtn.textContent = 'delete';
        delBtn.addEventListener('click',() =>{
            todos.splice(index,1);
            render();
            saveTodos();
        })
        li.appendChild(checkbox); 
        li.appendChild(textspan);
        li.appendChild(delBtn);
        return li;
    }


function render() {
    list.innerHTML = '';

    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node)
    });
}

function addTodo(){
    const text = input.value.trim();
    if(!text){
        return
    }

    //push a new todo object
    todos.push({text, completed:false});
    input.value ='';
    render()
    saveTodos()
}

addbtn.addEventListener('click',addTodo);
render();
