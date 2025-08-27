import readline from "readline";
import fs from "fs";

const fileName = "tasks.json"

let todos = [];
if (fs.existsSync(fileName)) {
    const data = fs.readFileSync(fileName, "utf-8");
    todos = JSON.parse(data || "[]");
} else {
    fs.writeFileSync(fileName, "[]");
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

function saveTasks() {
    fs.writeFileSync(fileName, JSON.stringify(todos, null, 2));
}

function showMenu() {
    console.log("\n1. Enter Task ")
    console.log("2. View Tasks ")
    console.log("3. Delete Task")
    console.log("4. Exit ")
    rl.question("Choose an option: ", handleInput);
}

const handleInput = (Option) => {
    if (Option === "1") {
        rl.question("Enter Task Name: ", (task) => {
            todos.push(task)
            saveTasks();
            console.log("Task added ", task)
            showMenu();
        })
    }

    else if (Option === "2") {
        if (todos.length === 0) {
            console.log("No tasks added yet...")
        }
        console.log("\nTask List:");
        todos.forEach((task, index) => {
            console.log(`${index + 1}: ${task}`);
        });
        showMenu();
    }

    else if (Option === "3") {
        if (todos.length === 0) {
            console.log("No tasks to delete..")
            return showMenu();
        }
        rl.question("Enter task number to delete.", (num) => {
            const index = parseInt(num) - 1;
            if (index >= 0 && index < todos.length) {
                const deleteTask = todos.splice(index, 1);
                saveTasks();
                console.log(`Tasks deleted: ${deleteTask}`);
            } else {
                console.log("Enter tasks is Invalid.. ")
            }
            showMenu();
        })
    }

    else if (Option === "4") {
        console.log("Thankyou for visiting the CLI ")
        rl.close();
    }

    else {
        console.log("Invalid Option! Choose a Vaild Option: ")
        showMenu();
    }
}
showMenu()