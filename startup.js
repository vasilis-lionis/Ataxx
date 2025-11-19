document.getElementById("play").addEventListener("click", lobby);

document.getElementById("about us").addEventListener("click", aboutUs);

document.getElementById("tutorial").addEventListener("click", tutorial);

function lobby(){
     location.assign("src/websites/Lobby/lobby.html");
}

function aboutUs(){
     location.assign("src/websites/AboutUs/aboutUs.html");
}

function tutorial(){
     location.assign("src/websites/Tutorial/tutorial.html");
}



