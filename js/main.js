const log = console.log;

window.addEventListener("DOMContentLoaded", init);

function init(ev) {
  let a = document.querySelector("main > h2");
  a.addEventListener("click", handleNav);
}
async function handleNav(ev) {
  ev.preventDefault();
  const zeroOrOne = Math.round(Math.random());
  const action = zeroOrOne === 0 ? actionA : actionB;
  const color = await action();
  action().then((color) => {
    document.body.style.backgroundColor = color;
    const main = document.querySelector("main");
    const p = document.createElement("p");
    p.textContent = "Background color is " + color;
    main.append(p);
  });
}
function actionA() {
  return new Promise((resolve) => {
    const delay = Math.random() * 1000 + 1000;
    setTimeout(() => {
      resolve(randomHexColor());
    }, delay);
  });
}
function actionB() {
  return new Promise((resolve) => {
    const delay = Math.random() * 1000 + 1000;
    setTimeout(() => {
      resolve(randomHexColor());
    }, delay);
  });
}
function randomHexColor() {
  const hex = Math.floor(Math.random() * 0xffffff).toString(16);
  return "#" + hex.padStart(6, "0");
}
