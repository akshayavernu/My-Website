function addToDo() {
    const toDoInput = document.getElementById('toDoInput');
    const toDoTest = toDoInput.value.trim();

    if (toDoTest === '') {
        alert('Please enter a task');
        return;
    }

    const toDoList = document.getElementById('toDoList');
    const listItem = document.createElement("li");

    const toDoSpan = document.createElement('span');
    toDoSpan.textContent = toDoTest;

/* Complete Button */    
    const completeButton = document.createElement('button');
    completeButton.innerHTML = '✔';
    completeButton.onclick = () => {
        toDoSpan.classList.toggle('completed');
    };

/* Remove Button */ 
    const removeButton = document.createElement('button')
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';
    removeButton.onclick = () => {
        toDoList.removeChild(listItem);
    }

    listItem.appendChild(completeButton);
    listItem.appendChild(toDoSpan);
    listItem.appendChild(removeButton);

    toDoList.appendChild(listItem);

    toDoInput.value = ''; 
};

       

