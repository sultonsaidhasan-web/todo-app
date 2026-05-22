const elForm = document.querySelector(".js-form");
const elInp = document.querySelector(".js-input");
const elList = document.querySelector(".js-list");

const themeBtn = document.querySelector("#themeBtn");
const body = document.body;

const arr = [];

const renderFunc = (array, list) => {

    list.innerHTML = "";

    array.forEach(item => {

        const elItem = document.createElement("li");

        const leftBox = document.createElement("div");

        const elCheck = document.createElement("input");
        const elSpan = document.createElement("span");

        const elDelete = document.createElement("button");

        elCheck.type = "checkbox";
        elCheck.checked = item.isChecked;

        elSpan.textContent = item.todo;

        elDelete.textContent = "Delete";
        elDelete.classList.add("btn", "btn-danger", "btn-sm");

        leftBox.classList.add("left-box");

        if (item.isChecked) {
            elSpan.style.textDecoration = "line-through";
            elSpan.style.opacity = "0.6";
        }

        elCheck.addEventListener("change", () => {
            item.isChecked = !item.isChecked;
            renderFunc(arr, elList);
        });

        elDelete.addEventListener("click", () => {

            const findIndex = arr.findIndex(todo => todo.id === item.id);

            arr.splice(findIndex, 1);

            renderFunc(arr, elList);
        });

        leftBox.appendChild(elCheck);
        leftBox.appendChild(elSpan);

        elItem.appendChild(leftBox);
        elItem.appendChild(elDelete);

        list.appendChild(elItem);

    });

};

elForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const inpVal = elInp.value.trim();

    if (inpVal === "") {
        return;
    }

    arr.push({
        id: arr.length + 1,
        todo: inpVal,
        isChecked: false
    });

    renderFunc(arr, elList);

    elInp.value = "";

});

themeBtn.addEventListener("click", () => {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }

});