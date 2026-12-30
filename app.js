var heading=document.querySelector("#heading")
var ligthbtn=document.querySelector("#light")
var darkbtn=document.querySelector("#dark")
var body=document.querySelector("#body")

function dark() {




    body.style.backgroundColor="black"
    heading.style.color = "white"
    // darkbtn.style.backgroundColor="yellow"
    // darkbtn.style.color="black"
    //  ligthbtn.style.backgroundColor="royalblue"
    // ligthbtn.style.color="blck"
    heading.innerHTML="Night Mode"
    localStorage.setItem("Mode","Dark")
}
function light() {
    body.style.backgroundColor="white"
    heading.style.color = "black"
    // ligthbtn.style.backgroundColor="yellow"
    // ligthbtn.style.color="black"
    // darkbtn.style.backgroundColor="royalblue"
    // darkbtn.style.color="black"
    heading.innerHTML="Day Mode"
     localStorage.setItem("Mode","Light")
}
var getMode=localStorage.getItem("Mode")
if((getMode).toLowerCase()=="dark"){
    dark()
}else{
    light()
}