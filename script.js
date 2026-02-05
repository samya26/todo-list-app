// Get elements from HTML
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

// Function to add a new task
function addTask() {
    // Get the text from input box
    const taskText = taskInput.value.trim();
    
    // Check if input is empty
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create a new list item (li)
    const li = document.createElement('li');
    
    // Create a span for the task text
    const span = document.createElement('span');
    span.textContent = taskText;
    
    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    
    // Add click event to delete button
    deleteBtn.onclick = function() {
        li.remove();
    };
    
    // Add span and button to li
    li.appendChild(span);
    li.appendChild(deleteBtn);
    
    // Add li to the task list
    taskList.appendChild(li);
    
    // Clear the input box
    taskInput.value = '';
}

// Add task when button is clicked
addButton.addEventListener('click', addTask);

// Add task when Enter key is pressed
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});