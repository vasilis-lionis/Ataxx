logout_all()

function logout_all(){
     const payload = {
          operation: "logout_all"
     };
     const res =  fetch('http://localhost/ADISE/API/users/index.php',{
          method : 'POST',
          headers:{
               'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
     })
     
}
const connected = [];
var help =0;
// Function to close a specific popup
async function closePopup(e) {
     var usernameid;
     var passwordid;
     var playerid;
     var popupId;
     const playBtn = document.getElementById("playBtn");
     if(e.target.id == "registerBtn1"){
          usernameid = "username1";
          passwordid = "password1";
          playerid = "player1"
          popupId = "popup1"
     }else{
          usernameid = "username2";
          passwordid = "password2";
          playerid = "player2"
          popupId = "popup2"
     }
     const  res = await GetUser(usernameid,passwordid,"login");
     user = document.getElementById(usernameid).value;
     pass = document.getElementById(passwordid).value;
     if(user == ""){
          alert("Παρακαλώ πολύ εισάγετε τιμή στο πεδίο username")
          return
     }
     else if(pass == ""){
          alert("Παρακαλώ πολύ εισάγετε τιμή στο πεδίο password")
          return
     }
     
     if (res.username == "" && res.password == ""){
          alert("Ο χρήστης δεν βρέθηκε")
          return
     }
     else{
          document.getElementById(playerid).innerHTML = document.getElementById(usernameid).value;
          document.getElementById(popupId).style.display = "none";
          connected.push(usernameid)
          if(usernameid == "username1" ){
               localStorage.setItem(String("player1"),user)
          }else if(usernameid == "username2"){
               localStorage.setItem(String("player2"),user)
          }
          alert("Επιτυχής Σύνδεση")
     }
     if(connected.length == 2){
          playBtn.addEventListener("click", play)
     }
     
}

const registerBtn1 = document.getElementById("registerBtn1");
const registerBtn2 = document.getElementById("registerBtn2");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn1 = document.getElementById("logoutBtn1");
const logoutBtn2 = document.getElementById("logoutBtn2");

registerBtn1.addEventListener("click", closePopup)
registerBtn2.addEventListener("click", closePopup)
logoutBtn1.addEventListener("click",openPopup)
logoutBtn2.addEventListener("click",openPopup)

function openPopup(e) {
     if(e.target.id == "logoutBtn1"){
          usernameid = "username1";
          passwordid = "password1";
          popupId = "popup1"
          connected.shift()
     }else{
          usernameid = "username2";
          passwordid = "password2";
          popupId = "popup2"
          connected.slice(1)
     }
     if (!confirm('Αποσύνδεση;')) {
          return;
     }
     document.getElementById(popupId).style.display = "flex";
     GetUser(usernameid,passwordid,"logout")
}

async function GetUser(usernameid,passwordid,operation){
     const username = document.getElementById(usernameid).value;
     const password = document.getElementById(passwordid).value;
     const payload = {
          username: username,
          password: password,
          operation: operation
     };
     const res = await fetch('http://localhost/ADISE/API/users/index.php',{
          method : 'POST',
          headers:{
               'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
     })
     .then(response=> response.json())
     console.log(res)
     return res[0]; 
}

function play(){
     
     location.assign("../game/game.html");
}

