function addTask() {
    const input = document.getElementById('newTaskInput');
    if(input.value.trim()) {
        const taskList = document.getElementById('taskList');
        const newItem = document.createElement('li');
        
       
        const taskText = document.createElement('span');
        taskText.textContent = input.value;
        
        
        const buttonsDiv = document.createElement('div');
        
        
        const editBtn = document.createElement('button');
        editBtn.textContent = '✏️ Редактировать';
        editBtn.style.marginRight = '5px';
        editBtn.style.backgroundColor = '#FFC107';
        editBtn.onclick = function() {
            const newText = prompt('Редактировать задачу:', taskText.textContent);
            if(newText && newText.trim()) {
                taskText.textContent = newText.trim();
            }
        };
        
       
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '❌ Удалить';
        deleteBtn.style.backgroundColor = '#DC3545';
        deleteBtn.onclick = function() {
            taskList.removeChild(newItem);
        };
        
        buttonsDiv.appendChild(editBtn);
        buttonsDiv.appendChild(deleteBtn);
        newItem.appendChild(taskText);
        newItem.appendChild(buttonsDiv);
        taskList.appendChild(newItem);
        input.value = '';
    }
}