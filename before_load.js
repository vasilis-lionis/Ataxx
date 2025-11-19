function get_current_id(){
     operation = "id"

                         //https://users.iee.ihu.gr/~iee2020081/ADISE/API/game/index.php
     const id =  fetch("http://localhost/ADISE/API/game/index.php",{
         method:"POST",
         headers:{
             'Content-Type': 'application/json'
         },
         body: JSON.stringify({
             player_1 : localStorage.getItem("player2"),
             player_2 : localStorage.getItem("player1"),
             operation : this.operation

             })
         })
        .then(res => res.json())
        .then(data =>{  
            console.log(data)
             

            if(data === "No matches" || data === "Ended"){ 
               Create_new_board();
            }else{
                 localStorage.setItem('id',data);
            }

        })

        return;
 }

function Create_new_board(){
     operation = "new_board"

     const data = {
         operation: this.operation, 
         player_1 : localStorage.getItem("player2"),
         player_2 : localStorage.getItem("player1"),
         status : "Ongoing",
         player_turn : P2
     }
     
     fetch("http://localhost/ADISE/API/game/index.php",{
         method:"POST",
         headers:{
             'Content-Type': 'application/json'
         },
         body: JSON.stringify(
            data
         )
     })
     .then(res => res.json())
                   // This will be the Id of the current game.
     .then(data => localStorage.setItem("id",data))
}
console.log("starting id")

get_current_id()

console.log("finished id")