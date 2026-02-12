// this is the JavaScript file for the to-do list example
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const addBtn = document.getElementById("add-btn");

addBtn.addEventListener("click", addTask);

inputBox.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});


function addTask() {
    if(inputBox.value == '') {
        alert("You must write something!");
    }
    else {
        // 1. create a new list item
        let li = document.createElement("li");
        // 2. equate the value of the list item to value of the input
        li.innerHTML = inputBox.value;
        // 3. add new list to the list container
        listContainer.appendChild(li);
        // 4. clear the input box
        inputBox.value = '';
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; // this is the cross item
        li.appendChild(span);
    }
    saveData();
}

// this is for the click function
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        // adds/removes the class "checked" from the list item 
        saveData();
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }

}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showList() {
    listContainer.innerHTML = localStorage.getItem("data");
}
showList();