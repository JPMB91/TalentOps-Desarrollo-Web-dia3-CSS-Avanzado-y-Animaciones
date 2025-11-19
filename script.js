document.getElementById("boton-hamburguesa").addEventListener("click", () =>{
  var menu = document.getElementById("menu-hamburguesa")
  menu.classList.toggle("active")
})

const themeToggle = document.getElementById( "theme-toggle");
html = document.documentElement
const currentTheme = localStorage.getItem("theme") || "light"

html.setAttribute("data-theme", currentTheme)

themeToggle.textContent = currentTheme === "dark"? "☀️" : "🌙";

themeToggle.addEventListener("click", () =>{
  const currentTheme = html.getAttribute("data-theme")
  const toggle = currentTheme === "dark" ? "light": "dark"

  html.setAttribute("data-theme", toggle)
  localStorage.setItem("theme", toggle)
    themeToggle.textContent = toggle === "dark" ? "☀️" : "🌙";

})