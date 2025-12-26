// Create 10,000 items
const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);


const ITEM_HEIGHT = 40;
const VIEWPORT_HEIGHT = 500;
const BUFFER = 5;


const container = document.getElementById("container");
const list = document.getElementById("list");

function getVisibleRange(scrollTop) {
  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT); //converts scroll values form pixel to index values
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ITEM_HEIGHT);//calculate how many itmes are fit into the viewport (or)scrool list

  const start = Math.max(0, startIndex - BUFFER); 
  const end = Math.min(items.length, startIndex + visibleCount + BUFFER);           //these start and end lines are used to render items in before of the scrool list and after of the scrool list


  return { start, end };
}

// Render only visible items
function renderItems(start, end) {
  const visibleItems = items.slice(start, end);   //it decides to show only items it has to be renderd 
  list.innerHTML = "";    //clears the before rendered items

  visibleItems.forEach((text, i) => {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = text;                                                             //add the rendered items on the list
    div.style.transform = `translateY(${(start + i) * ITEM_HEIGHT}px)`;
    list.appendChild(div);
  });
}

// Fake full list height
function updateHeight() {
  list.style.height = `${items.length * ITEM_HEIGHT}px`;
}

// Main render function
function render(scrollTop = 0) {
  const { start, end } = getVisibleRange(scrollTop);
  renderItems(start, end);
  updateHeight();
}

// Throttle scroll rendering using requestAnimationFrame
let isTicking = false;

container.addEventListener("scroll", () => {
  if (!isTicking) {
    requestAnimationFrame(() => {                                           //requestAnimationFrame this function prevents from continoues firing of scrool event and reduce the usage of CUP
      render(container.scrollTop);
      isTicking = false;
    });
    isTicking = true;
  }
});

// Handle window resize
window.addEventListener("resize", () => {
  render(container.scrollTop);
});

// Initial render
render(0);
