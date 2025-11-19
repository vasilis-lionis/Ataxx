const registerBtn = document.getElementById("registerBtn");

registerBtn.addEventListener("click", FindUser)

async function FindUser(){
     const username = document.getElementById("username").value;
     const password = document.getElementById("password").value;
     if (username == "" && password == ""){
          alert("Εισάγετε username και password")
          return 
     }
     else if(username == ""){
          alert("Εισάγετε username")
          return
     }else if (password == ""){
          alert("Εισάγετε password")
          return
     }
     if(username.length >10){
          alert("Εισάγετε μικρότερο username")
          return
     }
     if(password.length<5){
          alert("Εισάγετε μεγαλύτερο password")
          return
     }
     const operation = "login"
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
     if(res[0].username == "" && res[0].password == "" ){
          GetUser() 
     }else{
          alert("Υπάρχει αυτός ο χρήστης")
     }
     
}

async function GetUser(){
     const username = document.getElementById("username").value;
     const password = document.getElementById("password").value;
     const operation = "create"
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
     if(res == "User posted"){
          alert("Επιτυχής Εγγραφή")
          window.close();
          //location.assign("../Lobby/lobby.html"); 
     }
     else{
          alert("Αντιμετωπίζουμε κάποιο πρόβλημα")
     }
}

