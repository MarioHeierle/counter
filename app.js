

let counters = JSON.parse(localStorage.getItem("counters")) ?? [];
const list = document.getElementById("list");
const nameInput = document.getElementById("name");
const goalInput = document.getElementById("goal");
const colorInput = document.getElementById("color");
let color = "#000";

const add_counter_button = document.getElementById("add_counter");
const hide_add_counter_details = document.getElementById("hide");
const add_counter_details = document.getElementById("container_add_counter");

function render() {
  list.innerHTML = "";

  for (const counter of counters) {
    const div = document.createElement("div");
    div.classList.add("counter");
    const div_number = document.createElement("div");
    div_number.classList.add("counter_number");
    const div_operator = document.createElement("div");
    div_operator.classList.add("counter_operator");
    const div_action = document.createElement("div");
    div_action.classList.add("counter_action");
    const text = document.createElement("h1");
    const title = document.createElement("h2");


    const add_button = document.createElement("button");
    add_button.textContent = "+";
    add_button.classList.add("operator");
    add_button.addEventListener("click", () => {
        counter.count++;
        save();
        render();
    });

    const sub_button = document.createElement("button");
    sub_button.textContent = "-";
    sub_button.classList.add("operator");
    sub_button.addEventListener("click", () => {
        counter.count--;
        save();
        render();
    });

    const resetButton = document.createElement("button");
    resetButton.textContent = "Reset";
    resetButton.classList.add("reset");
    resetButton.addEventListener("click", () => {
        counter.count = 0;
        save();
        render();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete");
    deleteButton.addEventListener("click", () => {
    if (confirm("Delete " + counter.name + "?")) {
        counters = counters.filter(c => c !== counter);
        save();
        render();
    }
    });


    // makes visuals
    if(counter.goal != 0 && counter.goal != undefined) {
        text.textContent = counter.count + " / " + counter.goal;
    } else {
        text.textContent = counter.count;    
    }

    if(counter.name != null) {
        title.textContent = counter.name;
    }
    
    if(counter.color != null) {
        div.style.color = counter.color;
        title.style.borderColor = counter.color;
        add_button.style.color = counter.color;
        sub_button.style.color = counter.color;
    }


    // combines all the elements together
    div_operator.append(add_button, sub_button);
    div_number.append(text, div_operator);
    div_action.append(resetButton, deleteButton);
    div.append(title, div_number, div_action);
    list.append(div);
  }
}
render();

document.getElementById("add").addEventListener("click", () => {
    const name = capitalizeFirstLetter(nameInput.value.trim());
    const goal = goalInput.value.trim();
    if(name !== "") {
        if(goal !== "") {
            counters.push({ name: name, count: 0, goal: goal, color: color })
        } else {
            counters.push({ name: name, count: 0, goal: 0, color: color })
        }
    } else {
        console.log("Error: Please enter a name for the counter.");
        nameInput.classList.add("required");
        return;
    }
    save();
    render();
});

add_counter_button.addEventListener("click", () => {
    add_counter_details.classList.remove("hidden");
    add_counter_button.classList.add("hidden");
    color = getRandomColor();
    colorInput.style.color = color;
})

hide_add_counter_details.addEventListener("click", () => {
    add_counter_details.classList.add("hidden");
    add_counter_button.classList.remove("hidden");
})

colorInput.addEventListener("click", () => {
    color = getRandomColor();
    colorInput.style.color = color;
})

function save() {
  localStorage.setItem("counters", JSON.stringify(counters));
}

// helper functions

function getRandomColor() {
  var letters = '0123456789ABCDEF';
  var color = '#';
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}