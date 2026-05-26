let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskForm = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const taskDescription = document.getElementById("taskDescription");
const taskList = document.getElementById("taskList");
const filterInput = document.getElementById("filterInput");

const cityInput = document.getElementById("cityInput");
const weatherBtn = document.getElementById("weatherBtn");
const weatherResult = document.getElementById("weatherResult");

function renderTasks(taskArray) {
  taskList.innerHTML = "";

  taskArray.map((task) => {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    taskDiv.innerHTML = `
      <h3>${task.name}</h3>
      <p>${task.description}</p>
      <button class="delete-btn" onclick="deleteTask(${task.id})">
        Delete
      </button>
    `;

    taskList.appendChild(taskDiv);
  });
}

taskForm.onsubmit = function (e) {
  e.preventDefault();

  const newTask = {
    id: Date.now(),
    name: taskName.value,
    description: taskDescription.value,
  };

  tasks.push(newTask);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  renderTasks(tasks);

  taskForm.reset();
};

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  renderTasks(tasks);
}

filterInput.addEventListener("keyup", function () {
  const keyword = filterInput.value.toLowerCase();

  const filteredTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(keyword)
  );

  renderTasks(filteredTasks);
});

renderTasks(tasks);

weatherBtn.onclick = async function () {
  const city = cityInput.value;

  const apiKey = "YOUR_API_KEY";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    weatherResult.innerHTML = `
      City: ${data.name} <br>
      Temperature: ${data.main.temp} °C
    `;
  } catch (error) {
    weatherResult.innerHTML = error.message;
  }
};