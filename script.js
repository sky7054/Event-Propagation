
const images = document.getElementById('images');

// images.addEventListener("click", function(e){
//     console.log("images clicked");
// },false);

// document.getElementById('owl').addEventListener("click", function(event){
//     console.log("owl clicked"); // event bubbling
//     event.stopPropagation();
    
// },false);


document.getElementById('google').addEventListener("click", function(e){
    console.log(e.target.tagName);
    e.preventDefault();
})


document.getElementById('images').addEventListener("click", function(e){
    if(e.target.tagName === "IMG"){
        const removeIt = e.target.parentElement;
        console.log(removeIt);
         removeIt.remove();
        // removeIt.parentNode.removeChild(removeIt)
    }
});

// document.getElementById('images').addEventListener("click", function(e){
//         const removeIt = e.target.parentNode;
//         console.log(removeIt);
        
//         // removeIt.remove();

//        removeIt.parentNode.removeChild(removeIt)
// });