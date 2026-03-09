// Welcome alert
window.onload = function(){
    alert("Welcome to Sunshine Cafe ❤️🥂");
}


// Change background color animation
let colors = ["#f5f5f5", "#fff3e0", "#fce4ec", "#e8f5e9"];
let index = 0;

setInterval(function(){

    document.body.style.backgroundColor = colors[index];
    index++;

    if(index == colors.length){
        index = 0;
    }

},3000);