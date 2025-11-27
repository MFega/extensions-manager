const body = document.body;
const light = document.querySelector(".mode");
const intro = document.querySelector(".intro");
const cases = document.querySelectorAll(".cases button");
const casePara = document.querySelectorAll(".case p");
const box = document.querySelectorAll(".box");
const content = document.querySelectorAll(".content h3");
const content2 = document.querySelectorAll(".content p")
const toggle = document.querySelectorAll(".toggle");
const ball = document.querySelectorAll(".ball");
const remove = document.querySelectorAll(".remove");
const extension = document.querySelector(".text h1")
const sun = document.getElementById("sun")
const moon = document.getElementById("moon")

let darkMode = localStorage.getItem("dark-mode");

const enableDarkMode = function(){
    body.style.background = "linear-gradient(180deg, #040918 0%, #091540 100%)"
    intro.style.background = "hsl(226, 25%, 17%)"
    extension.style.color = "hsl(200, 60%, 99%)"
    light.style.background = "hsl(225, 23%, 24%)"
    sun.style.display = "block"
    moon.style.display  = "none"

    // toggle.forEach(_toggle =>{
    //     _toggle.style.background ="hsl(225, 23%, 24%)"
    // })
    box.forEach(box =>{
        box.style.background = "hsl(226, 25%, 17%)"
    })
    cases.forEach(cases =>{
        cases.style.background = "hsl(226, 25%, 17%)"
        cases.style.color = "hsl(200, 60%, 99%)"
    })

    // Ensure selected button stays orange
document.querySelectorAll('.cases button.selected').forEach(btn => {
    btn.style.background = "hsl(3, 86%, 64%)";
     // readable in dark mode
  });
    
    content.forEach(content =>{
        content.style.color = "hsl(200, 60%, 99%)"
    })

    
    remove.forEach(_remove =>{
        _remove.style.color = "hsl(200, 60%, 99%)"
    })
    localStorage.setItem("dark-mode", "enabled");
    
}

const disableDarkMode = function(){
    body.style.background = "linear-gradient(180deg, #EBF2FC 0%, #EEF8F9 100%)"
    intro.style.background = "hsl(200, 60%, 99%)"
    extension.style.color = "initial"
    sun.style.display = "none"
    moon.style.display  = "block"
    light.style.background = "hsl(0, 0%, 78%)"
    // toggle.forEach(_toggle =>{
    //     _toggle.style.background ="hsl(0, 0%, 78%)"
    // })
    box.forEach(box =>{
        box.style.background = "hsl(200, 60%, 99%)"
    })
    cases.forEach(cases =>{
        cases.style.background = "hsl(200, 60%, 99%)"
        cases.style.color = "initial"
    })
    
    document.querySelectorAll('.cases button.selected').forEach(btn => {
        btn.style.background = "hsl(3, 86%, 64%)";
         // readable in light mode
      });

    content.forEach(content =>{
        content.style.color = "hsl(227, 75%, 14%)"
    })
    
    remove.forEach(_remove =>{
        _remove.style.color = "initial"
    }) 
    localStorage.setItem("dark-mode", "disabled");
    
}


if(darkMode === "enabled"){
    enableDarkMode();
}

light.addEventListener("click", (e)=>{
    darkMode = localStorage.getItem("dark-mode")
    if(darkMode === "disabled"){
        enableDarkMode();
    }
    else{
        disableDarkMode();
    }
})

let currentFilter = 'all';

toggle.forEach((_toggle, index) =>{
    _toggle.addEventListener("click", ()=>{
      const targetBallId = _toggle.getAttribute("data-target")
      const targetBall = document.getElementById(targetBallId)

      _toggle.classList.toggle("active");

      if(targetBall){
        targetBall.classList.toggle("active");
      }
      
       // Toggle active/inactive class on the parent tool
    const toolDiv = _toggle.closest('.box');
    toolDiv.classList.toggle("active");
    toolDiv.classList.toggle("inactive");

    // Update filter view
    filterTools(currentFilter);
     
    })
})

// Function to filter tools
function filterTools(filter) {
    currentFilter = filter;

//   // Remove 'selected' from all buttons
//   document.querySelectorAll('.cases button').forEach(btn => {
//     btn.classList.remove('selected');
//   });

//   // Add 'selected' to the clicked button
//   const activeBtn = document.querySelector(`.cases button[onclick="filterTools('${filter}')"]`);
//   if (activeBtn) {
//     activeBtn.classList.add('selected');
//   }

    document.querySelectorAll('.box').forEach(toolDiv => {
      const isActive = toolDiv.classList.contains('active');
      if (filter === 'all') {
        toolDiv.style.display = 'block'; // show all
      } else if (filter === 'active') {
        toolDiv.style.display = isActive ? 'block' : 'none';
      } else if (filter === 'inactive') {
        toolDiv.style.display = isActive ? 'none' : 'block';
      }
    });
  }

  // Toggle theme manually


