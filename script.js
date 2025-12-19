
const inputA = document.querySelector("#inputA");
const inputB = document.querySelector("#inputB");
const calcButton = document.querySelector("#calcButton");
const task1 = document.querySelector("#task1");


calcButton.addEventListener("click", () => {

    const a = Number(inputA.value);
    const b = Number(inputB.value);

    const c = a + b;

    task1.innerHTML = `<p>Результат: ${a} + ${b} = <strong>${c}</strong></p>`;
});
const addCircleButton = document.querySelector("#addCircleButton");
const task2 = document.querySelector("#task2");

function addCircle() {
    const newCircle = document.createElement("div");

    newCircle.classList.add("circle");

    const circleCount = task2.children.length + 1;
    newCircle.textContent = circleCount;

    task2.appendChild(newCircle);
}
addCircleButton.addEventListener("click", addCircle);