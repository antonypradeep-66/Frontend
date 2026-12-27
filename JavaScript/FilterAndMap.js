const tasks = [
  { id: 1, title: "Build REST API", done: true },
  { id: 2, title: "Learn React", done: false },
  { id: 3, title: "Deploy Docker", done: false }
]

const pendingTasks = tasks.filter(task => !task.done);
console.log(pendingTasks);

const pendingTitles = pendingTasks.map(task => task.title);
console.log(pendingTitles);


const resultTasks = tasks
    .filter(task => !task.done)
    .map(({title}) => title.toUpperCase());

console.log(resultTasks);