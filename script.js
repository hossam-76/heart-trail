// const bodyEl = document.querySelector("body");

// bodyEl.addEventListener("mousemove", (event) => {
//   const yPos = event.offsetY;
//   const xPos = event.offsetX;
//   const spanEl = document.createElement("span");
//   spanEl.style.left = xPos + "px";
//   spanEl.style.top = yPos + "px";
//   const size = Math.random() * 100;
//   spanEl.style.width = size + "px";
//   spanEl.style.height = size + "px";
//   bodyEl.appendChild(spanEl);
//   setTimeout(() => {
//     spanEl.remove();
//   }, 3000);
//   // bodyEl.appendChild(spanEl);
// });
// ////const bodyEl = document.querySelector("body");
const bodyEL = document.querySelector("body");

bodyEL.addEventListener("mousemove", (event) => {
  const xPos = event.offsetX;
  const yPos = event.offsetY;
  const spanEl = document.createElement("span");
  spanEl.style.left = xPos + "px";
  spanEl.style.top = yPos + "px";
  const size = Math.random() * 100;
  spanEl.style.height = size + "px";
  spanEl.style.width = size + "px";
  bodyEL.appendChild(spanEl);
  setTimeout(() => {
    spanEl.remove();
  }, 3000);
});
