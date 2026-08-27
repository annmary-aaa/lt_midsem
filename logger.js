/*
========================================================
COMMAND-LINE TASK LOGGER
CIA-2 PRACTICAL — NODE.JS
Attempted Tasks:
1, 2, 3, 4, 5, 8, 9, 10, 11, 13
========================================================

Task 2:
V8 executes JavaScript while libuv handles asynchronous
operations such as file-system I/O.

Task 3:
Official Node.js fs documentation:
https://nodejs.org/api/fs.html

Exact fs methods used:
- fs.readFile()
- fs.appendFile()
- fs.promises.appendFile()

Task 13 prediction:
start
end
promise
timeout

The Promise callback is a microtask and executes before
the setTimeout callback.
========================================================
*/

const fs = require("fs");

// TASK 4 — TIMESTAMP

function getTimestamp() {
    return new Date().toLocaleString();
}

// TASK 8 — CALLBACK-BASED SAVING

function saveTaskCallback(task, callback) {

    const taskEntry = `[${getTimestamp()}] ${task}\n`;

    fs.appendFile("tasks.txt", taskEntry, (err) => {

        // Error-first callback
        if (err) {
            callback(err);
            return;
        }

        callback(null);
    });
}

// TASK 10 — PROMISE-BASED SAVING

function saveTaskPromise(task) {

    const taskEntry = `[${getTimestamp()}] ${task}\n`;

    return fs.promises.appendFile("tasks.txt", taskEntry);
}

// TASK 11 — ASYNC/AWAIT

async function saveTaskAsync(task) {

    try {

        await saveTaskPromise(task);

        console.log("Task saved successfully using async/await.");

    } catch (err) {

        console.log("Error saving task:", err.message);

    }
}

// TASK 1

console.log("Task Logger Started");

// TASK 5 — COMMAND-LINE ARGUMENT

const task = process.argv[2];

if (!task) {

    console.log('Usage: node logger.js "Your task"');
    process.exit(1);

}

console.log(`Task entered: ${task}`);

// TASK 5 — USER CONFIRMATION

process.stdout.write("Save this task? (y/n): ");
process.stdin.setEncoding("utf8");
process.stdin.on("data", (input) => {
    const answer = input.trim().toLowerCase();

    if (answer === "y") {

        // Callback demonstration
        saveTaskCallback(task, (err) => {

            if (err) {

                console.log(
                    "Callback save failed:",
                    err.message
                );

            } else {

                console.log(
                    "Task saved successfully using callback."
                );

                // Promise / async-await demonstration
                saveTaskAsync(task);
            }

        });

    } else if (answer === "n") {

        console.log("Task cancelled.");

    } else {

        console.log("Please enter y or n.");

    }

    process.stdin.pause();

});

// TASK 9 — setTimeout

setTimeout(() => {
    console.log(
        "Reminder: review your tasks"
    );

}, 5000);

// TASK 9 — setInterval

const taskInterval = setInterval(() => {

    fs.readFile("tasks.txt", "utf8", (err, data) => {

        if (err) {

            console.log("Unable to count tasks.");
            return;

        }

        const lines =
            data.trim() === ""
                ? []
                : data.trim().split("\n");

        console.log(
            `Number of tasks logged so far: ${lines.length}`
        );

    });

}, 3000);

// TASK 9 — clearInterval

setTimeout(() => {

    clearInterval(taskInterval);

    console.log("Task counter stopped.");

}, 15000);

// TASK 13 — EVENT LOOP DEMONSTRATION

console.log("start");

setTimeout(() => {

    console.log("timeout");

}, 0);

Promise.resolve().then(() => {

    console.log("promise");

});

console.log("end");

/*
Expected:

start
end
promise
timeout

Actual order should be the same.
*/