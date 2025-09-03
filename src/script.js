const taskInput = document.querySelector('#task-input');
const addTaskBtn = document.querySelector('#add-task');
const todosList = document.querySelector('#todos-list');
const itemsLeft = document.querySelector('#items-left');
const clearCompletedBtn = document.querySelector('#clear-completed');
const emptyState = document.querySelector('.empty-state');
const dateElement = document.querySelector('#date');
const filters = document.querySelectorAll('.filter');

// This is where I save list of todos
let todos = [];
// This is the defualt filter 
let currentFilter = 'all';

addTaskBtn.addEventListener('click', () => {
  addTodo(taskInput.value);
});

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo(taskInput.value)
});

clearCompletedBtn.addEventListener('click', clearComplete)

function addTodo(text) {
  if (text.trim() === '') return;

  const todo = {
    id: Date.now(),
    text,
    completed: false,
  }
  todos.push(todo);
  // To save the todo in localStorage
  saveTodo();
  // To Display the todos
  renderTodo();

  taskInput.value = ' ';
}

function saveTodo() {
  localStorage.setItem('todos', JSON.stringify(todos))
  updateItemsCount();
  checkEmptyState();
}

function updateItemsCount() {
  let uncompletedTodos = todos.filter((todo) => !todo.completed);
  itemsLeft.textContent = `${uncompletedTodos.length} item${uncompletedTodos.length !== 1 ? "s" : ""} left`;
}


function checkEmptyState() {
  const filteredTodos = filterTodos(currentFilter);
  if (filteredTodos.length === 0) emptyState.classList.remove('hidden');
  else emptyState.classList.add('hidden')
}

function filterTodos(filter) {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.completed);
    case 'completed':
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
}

function renderTodo() {
  todosList.innerHTML = '';

  const filteredTodos = filterTodos(currentFilter);

  filteredTodos.forEach((todo) => {
    const todoItem = document.createElement('li');
    todoItem.classList.add('todo-item');
    if (todo.completed) todoItem.classList.add('completed')

    const checkBoxContainer = document.createElement('label');
    checkBoxContainer.classList.add('checkbox-container');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('todo-checkbox');
    checkbox.checked = todo.completed;

    checkbox.addEventListener('change', () => toggleTodo(todo.id))

    const checkmark = document.createElement('span');
    checkmark.classList.add('checkmark');

    checkBoxContainer.appendChild(checkbox);
    checkBoxContainer.appendChild(checkmark);

    const todoText = document.createElement('span');
    todoText.classList.add('todo-item-text');
    todoText.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn')
    deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));


    todoItem.appendChild(checkBoxContainer);
    todoItem.appendChild(todoText);
    todoItem.appendChild(deleteBtn);

    todosList.appendChild(todoItem);
  })
}

function toggleTodo(id) {
  todos = todos.map((todo) => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed }
    }
    return todo;
  })
  saveTodo();
  renderTodo();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodo();
  renderTodo();
}

function clearComplete() {
  todos = todos.filter((todo) => !todo.completed);
  saveTodo();
  renderTodo();
}


//Whenever we refrest the page we want old todos we saved before in localStorage

function loadTodos() {
  // Getting the todos from local Storage
  const storedTodos = localStorage.getItem('todos');
  if (storedTodos) todos = JSON.parse(storedTodos);
  renderTodo();
}

// filters
filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    setActiveFilter(filter.getAttribute("data-filter"));
  });
});

// If I click on active then those attributes will come as an argument 
// so here we have active clickable attributes so once we clicked we change the currentFilter to the click filter
function setActiveFilter(filter) { // ex: I have active filter

  //changing the filter as the user clicks
  currentFilter = filter;

  filters.forEach((item) => {
    if (item.getAttribute("data-filter") === filter) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
  renderTodo();
}


function setDate() {
  const options = {
    weekday: "long",
    month: "short",
    day: "numeric"
  };
  const today = new Date();
  dateElement.textContent = today.toLocaleDateString("en-US", options);
}

window.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  updateItemsCount();
  setDate();
});


