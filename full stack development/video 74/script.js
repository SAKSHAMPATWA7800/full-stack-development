let button = document.getElementById("btn")
// List of all mouse events
// https://developer.mozilla.org/en-US/docs/Web/API/Element#mouse_events
button.addEventListener("click", ()=>{
    // alert("I was clicked. Yayy!!")
    document.querySelector(".box").innerHTML = "<b>Yayy you were clicked</b> Enjoy your click!"
})

button.addEventListener("contextmenu", ()=>{
    alert("Don't hack us by Right click Please")
})

