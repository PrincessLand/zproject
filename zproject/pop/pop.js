const ham=document.getElementById('ham');

const menu=document.getElementById("menu");

//Credit for Event listener:
//Event listener learned from the hamburger tutorial I mentioned in css,
// as well as chat-gpt to help structure and explain what it does.
// Event listener is triggered by a specific action that is done on a webpage.
// In my case, those were “click”(when an element is clicked),
// “mouseenter”(when the mouse is hovering over it),and
// “mouseleave”(when the mouse leaves/hovers away from an element).
// When these events take place, then my javascript instructions are activated.

ham.addEventListener('click',  () => {
    ham.classList.toggle('active');
    menu.classList.toggle('active');
})

// Credit for querySelector
// “Query selector” is similar to “get element by id”, but rather than being specific
// to one id, it allows for the grouping of multiple elements to follow the same instruction,
// In my case, all the elements with a class of “hoverli”. “For each” is a call back
// function that allows my code to be used by each of my LIs independently
// from each other, rather than retyping my code individually for each Li.

document.querySelectorAll(".hoverli").forEach(li =>{
    const audio = document.getElementById(`${li.id}-audio`);

    li.addEventListener("mouseenter", ()=>{
        audio.curentTime=0
        audio.play();
    })

    li.addEventListener("mouseleave", ()=>{
        audio.pause()
        audio.currentTime = 0;
    })
})