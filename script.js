let tasks = []


const addTask = () => {
    const inputTask = document.getElementById('taskInput');
    const inputTaskValue = inputTask.value;

    if(inputTaskValue === '') {
        return;
    }

    tasks.push(inputTaskValue);
    inputTask.value = '';



    console.log(tasks);
    showTasks();

}

const showTasks = () => {
    console.log(tasks);
    const tasksLists = document.getElementById('tasksLists');
    tasksLists.innerHTML = '';

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');
        listItem.textContent = task;
        tasksLists.appendChild(listItem);
    })


}