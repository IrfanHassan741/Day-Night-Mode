var heading=document.querySelector("#heading")
var ligthbtn=document.querySelector("#light")
var darkbtn=document.querySelector("#dark")
var body=document.querySelector("#body")
var parents =document.querySelectorAll(".card")

function dark() {




    body.style.backgroundColor="black"
    heading.style.color = "white"
    // darkbtn.style.backgroundColor="yellow"
    // darkbtn.style.color="black"
    //  ligthbtn.style.backgroundColor="royalblue"
    // ligthbtn.style.color="blck"
    console.log();
    
    for (var i = 0; i < parents.length; i++) {
        parents[i].style.backgroundColor = "#101B32"
        parents[i].style.border = "3px solid #3B82F6"
        parents[i].style.color = "#3B82F6"
        var value=parents[i].children[4].children[i]
for (var i = 0; i < value.length; i++) {
    console.log(value[i]);
    
    
}


        //  parents[i].children[4].children[i].style.backgroundColor="#18233C"
        //  parents[0].children[4].children.style.backgroundColor="black"
    }
    heading.innerHTML="Night Mode"
    localStorage.setItem("Mode","Dark")
}
function light() {
    body.style.backgroundColor="white"
    heading.style.color = "black"
    // console.log()
    // ligthbtn.style.backgroundColor="yellow"
    // ligthbtn.style.color="black"
    // darkbtn.style.backgroundColor="royalblue"
    // darkbtn.style.color="black"
  for (var i = 0; i < parents.length; i++) {
        parents[i].style.backgroundColor = "white"
        parents[i].style.border = "none"
        parents[i].style.color = "black"
        parents[i].children[1].style.border="5px solid white"
    }

    heading.innerHTML="Day Mode"
     localStorage.setItem("Mode","Light")
}
var getMode=localStorage.getItem("Mode")
if((getMode).toLowerCase()=="dark"){
    dark()
}else{
    light()
}