const form = document.getElementById("habitForm");
const input = document.getElementById("habitInput");
const list = document.getElementById("habitList");
const progressBar = document.getElementById("progressBar");

let habits = [];

// Add habit
form.addEventListener("submit", function (e) {
    e.preventDefault();

    habits.push({
        id: Date.now(),
        text: input.value,
        completed: false
    });

    input.value = "";
    updateUI();
});

// Update UI
function updateUI() {
    list.innerHTML = "";

    let completedCount = 0;

    habits.forEach(habit => {
        if (habit.completed) completedCount++;

        const li = document.createElement("li");
        li.className = "list-group-item";

        li.innerHTML = `
            <span class="${habit.completed ? "habit-done" : ""}">
                ${habit.text}
            </span>
            <div class="action-btns">
                <button class="btn btn-sm btn-success" onclick="toggleHabit(${habit.id})">✔</button>
                <button class="btn btn-sm btn-danger" onclick="deleteHabit(${habit.id})">🗑</button>
            </div>
        `;

        list.appendChild(li);
    });

    updateProgress(completedCount);
}

// Mark habit done
function toggleHabit(id) {
    habits = habits.map(habit =>
        habit.id === id
            ? { ...habit, completed: !habit.completed }
            : habit
    );
    updateUI();
}

// Delete habit
function deleteHabit(id) {
    habits = habits.filter(habit => habit.id !== id);
    updateUI();
}

// Update progress bar
function updateProgress(done) {
    const total = habits.length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    progressBar.style.width = percent + "%";
    progressBar.textContent = percent + "%";
}
