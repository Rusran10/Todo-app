document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');
  const addTodoBtn = document.getElementById('addTodoBtn');
  const todoInput = document.getElementById('todoInput');
  const todoList = document.getElementById('todoList');
  const logoutBtn = document.getElementById('logoutBtn');
  const userNameDisplay = document.getElementById('userName');

  // Registration
  if(registerForm){
    registerForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('regName').value;
      const email = document.getElementById('regEmail').value;
      const password = document.getElementById('regPassword').value;

      let users = JSON.parse(localStorage.getItem('users') || "[]");
      if(users.find(u => u.email === email)){
        alert("User already exists!");
        return;
      }
      users.push({name, email, password});
      localStorage.setItem('users', JSON.stringify(users));
      alert("Registration successful! Please login.");
      window.location.href = "index.html";
    });
  }

  // Login
  if(loginForm){
    loginForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;

      let users = JSON.parse(localStorage.getItem('users') || "[]");
      const user = users.find(u => u.email === email && u.password === password);
      if(user){
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = "dashboard.html";
      } else {
        alert("Invalid credentials!");
      }
    });
  }

  // Dashboard
  if(todoList){
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if(!currentUser){
      window.location.href = "index.html";
    } else {
      userNameDisplay.textContent = currentUser.name;
    }

    let todos = JSON.parse(localStorage.getItem('todos') || "{}");
    todos = todos[currentUser.email] || [];

    function renderTodos(){
      todoList.innerHTML = "";
      todos.forEach((todo, index)=>{
        const li = document.createElement('li');
        li.textContent = todo;
        const delBtn = document.createElement('button');
        delBtn.textContent = "Delete";
        delBtn.onclick = () => {
          todos.splice(index,1);
          saveTodos();
          renderTodos();
        };
        li.appendChild(delBtn);
        todoList.appendChild(li);
      });
    }

    function saveTodos(){
      let allTodos = JSON.parse(localStorage.getItem('todos') || "{}");
      allTodos[currentUser.email] = todos;
      localStorage.setItem('todos', JSON.stringify(allTodos));
    }

    addTodoBtn.addEventListener('click', ()=>{
      const todoText = todoInput.value.trim();
      if(todoText){
        todos.push(todoText);
        saveTodos();
        todoInput.value = "";
        renderTodos();
      }
    });

    logoutBtn.addEventListener('click', ()=>{
      localStorage.removeItem('currentUser');
      window.location.href = "index.html";
    });

    renderTodos();
  }
});
