
/* 
--------------------------------------------------------------------------------
                            Initialize classes.
*/
class Calls {

    operation = null;

    // Create new board at DB and return the id of the new game.
    Create_new_board(){
        this.operation = "new_board"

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
        .then(id => localStorage.setItem("id",id))
    }

    // Load the last state of the game with specific id.
    async load_board(wanted_game_id){
        this.operation = "re-create_board"

        
        const db = await fetch("http://localhost/ADISE/API/game/index.php",{
            method:"POST",
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               operation: this.operation,
               game_id : wanted_game_id
            })
        })
        .then(res => res.json())

        
        if (player == P1){
            player_move = P1_move
        }
        else{
            player = P2
            player_move = P2_move
        }

        turn.innerHTML = player
        for (var i = 0; i < boxes.length; i++) {
            boxes[i].addEventListener('click',playable_cells);
            //boxes[i].style.backgroundColor = P2
        } 

        db.map((element,index)=>{
            boxes[index].style.backgroundColor = element.piece 
        })
    } 

    async We_got_move(data){
        const move = await fetch("http://localhost/ADISE/API/game/index.php",{
        method:"POST",
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(
            data
         )
        })
        .then(res => res.json())
    
        console.log(move)
    }

    get_current_id(){
        this.operation = "id"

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
                    this.Create_new_board();
                    //this.get_current_id()
                }else{
                    localStorage.setItem('id',data);
                }

            })
            .then(this.load_board(localStorage.getItem('id')))

            return;
    }
    
    async change_turn(turn){
        const current_turn = await fetch("http://localhost/ADISE/API/game/index.php",{
            method : 'POST',
            headers : {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                operation : 'turn',
                next_turn : turn,
                game_id : localStorage.getItem("id")
            })
        })
        .then(res => res.json())
    }

    async get_current_turn(){
        const current_turn = await fetch("http://localhost/ADISE/API/game/index.php",{
            method : 'POST',
            headers : {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                operation : 'get_turn',
                game_id : localStorage.getItem("id")
            })
        })
        .then(res => res.json())
        .then(data => player = data.turn)

    }

    async score(player){
        const Score = await fetch("http://localhost/ADISE/API/users/index.php",{
            method : 'POST',
            headers : {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username : player,
                operation: "update_score"
            })
        })
        .then(res => res.json())
    }

    async change_board_status(){
        const status = await fetch("http://localhost/ADISE/API/game/index.php",{
            method : 'POST',
            headers : {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                operation : 'change_board_status',
                status : "Ended",
                game_id : localStorage.getItem("id")
            })
        })
        .then(res => res.json())
    }

    destroy_game(){
        console.log("GAME SHOULD BE DESRTIYED")
        const status = fetch("http://localhost/ADISE/API/game/index.php",{
            method : 'POST',
            headers : {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                operation : 'destroy',
                game_id : localStorage.getItem("id")
            })
        })
        .then(res => res.json())
    }

}

class Rules{

    clean_board(){
        for(var i=0; i<64 ; i++){
            let item = document.getElementsByClassName('box').item(i)
            if(item.style.backgroundColor == player_move){
                item.style.backgroundColor = ""
            }
            item.removeEventListener('click',place_blob)
            item.addEventListener('click',playable_cells)
            item.style.pointerEvents = 'auto'
        }
    } 

    // Checks if the game end and keeps the score of it.
    end_game(){
        var i =0
        var darkred = 0 
        var navy = 0
        var finished = false;

        for (; i < boxes.length; i++) {
            switch (boxes[i].style.backgroundColor){
                // Check if there at least one darkred {P2} blob exist
                case P2 : darkred += 1; break;
                       
                // Check if there at least one navy {P1} blob exist
                case P1: navy += 1; break;    
            }
            
        }
    
        if(darkred + navy == i){ // Full board case υπάρχει προβλημα εδω με 33-31 board βγαζει ισοπαλεια!
            if(darkred>navy){
                calls.score(username1)
                alert(username1+" WINS")
            }else{
                calls.score(username2)
                alert(username2+" WINS")
            }
            finished = true;
        }
        else if(navy == 0){    // No Navy blobs -- Darkred wins
            calls.score(username1)
            alert(username1+" WINS")
            finished = true;
        }
        else if(darkred == 0){  // No Darkred blobs -- Navy wins
            calls.score(username2)
            alert(username2+" WINS")
            finished = true;
        }
        else {                  // No ending. The game continues 
            if(player == P2){
                player = P1
                player_move = P1_move
                turn.innerHTML = "blue turn's"
                calls.change_turn(P1)
        
            }
            else if(player == P1){
                player = P2
                player_move = P2_move
                turn.innerHTML = "red turn's"
                calls.change_turn(P2)
            }
        }
        document.getElementById("score1").innerHTML = darkred
        document.getElementById("score2").innerHTML = navy

        if(finished){
            calls.change_board_status()
            calls.destroy_game()
            if (confirm("Rematch???")) {
                Reset();
            } else {
                location.assign("../Score/score.html");
            }
        }
    }
  
}

class Consume{


    consume(tile_id){
        const area =this.consume_area(tile_id)
        var other_player
        if(player == P1){
            other_player = P2
        }
        else{
            other_player = P1
        }
        area.forEach(element => {
            const tile_place = document.getElementById(element)
            const tile =  element.split("r")[1].split("c")
            const tile_pos = [parseInt(tile[1]),parseInt(tile[0])]
    
            if(tile_place.style.backgroundColor == other_player){
                tile_place.style.backgroundColor = player
    
                const data = {
                    operation : "update_board",
                    end_x : tile_pos[1],
                    end_y : tile_pos[0],
                    color : player,
                    game_id : localStorage.getItem("id"),
                    change : 1
                }
                
                // Send to db this information
                calls.We_got_move(data)
    
            }
        })
    }
    
    consume_area(tile_id){
        const pos = tile_id.split("r")[1].split("c")
        const current_pos = [parseInt(pos[1]),parseInt(pos[0])]
        const positions= this.consume_positions(tile_id)
    
        const Top_left_corner = [positions[0],positions[1]]
        const Bottom_right_corner = [positions[2],positions[3]]
        var future_pos =[]
      // While Y cordinates of left corner is less than Y cordinates of right corner
      // Translation : create a loop for each avaliable col a blob can go 
    
        // Pos = [1,1,4,4]
        // Left = [1:x,1:y]
        // Right = [4:x,4:y]
    
        while (Top_left_corner[1] <= Bottom_right_corner[1]){ 
            
            while(Top_left_corner[0] <= Bottom_right_corner[0]){
                if (!(Top_left_corner[1] == current_pos[1] &&
                        Top_left_corner[0] == current_pos[0])){
                future_pos.push("r" + Top_left_corner[1]+ "c" + Top_left_corner[0])
                }
                Top_left_corner[0] +=1
            }
            Top_left_corner[1] +=1 
            Top_left_corner[0] = positions[0]
        }
        
        // return the 'ids' of listr element to modify their color 
        return future_pos
    }
    
    consume_positions(tile_id){
        const pos = tile_id.split("r")[1].split("c")
        const current_pos = [parseInt(pos[1]),parseInt(pos[0])] 
        const consume_area = []
        
        for(var i =0; i<2; i++){
            
            if (current_pos[i]-1 > 0){
                consume_area.push(current_pos[i]-1) // check X-Y to DOWN by 1
            }
            else  consume_area.push(current_pos[i])
              
            if (current_pos[i]+1 <= 8 ){
                consume_area.push(current_pos[i]+1) // check X-Y to UP by 1
            }  
            else  consume_area.push(current_pos[i])
    
        }
    
        const temp = consume_area[1]
        consume_area[1] = consume_area[2]
        consume_area [2] = temp
        return consume_area
    
    
    }
}

class Movement {

    playable_area(position){
        const pos = position.split("r")[1].split("c")
        const current_pos = [parseInt(pos[1]),parseInt(pos[0])]
        const positions= this.playable_positions(current_pos)
            
        const Top_left_corner = [positions[0],positions[1]]
        const Bottom_right_corner = [positions[2],positions[3]]
        var future_pos =[]
        // While Y cordinates of left corner is less than Y cordinates of right corner
        // Translation : create a loop for each avaliable col a blob can go 
            
        // Pos = [1,1,4,4]
        // Left = [1:x,1:y]
        // Right = [4:x,4:y]
            
         while (Top_left_corner[1] <= Bottom_right_corner[1]){ 
                    
            while(Top_left_corner[0] <= Bottom_right_corner[0]){
                if (!(Top_left_corner[1] == current_pos[1] &&
                    Top_left_corner[0] == current_pos[0])){
                        future_pos.push("r" + Top_left_corner[1]+ "c" + Top_left_corner[0])
                }
                Top_left_corner[0] +=1
            }
            Top_left_corner[1] +=1 
            Top_left_corner[0] = positions[0]
        }
                
            // return the 'ids' of listr element to modify their color 
        return future_pos
            
    }
            
    playable_positions(pos){
            
        // Put into places the corners of where a blob can go.
        // This happen to have only 4 items to the array 
        // 2 for the 'top-left' corner and 2 for the 'bottom-corner'
            
        const current_pos = pos
                
        var positions = []
        for(var i=0;i<2;i++){
            
            // Can go 2? {Push new item}
            // if not: Can go 1? {Push new item}
            // If not: Push current_pos
            if ((current_pos[i]-2 > 0)){
                positions.push(current_pos[i]-2) // check X-Y to UP by 1
            }
            else if ((current_pos[i]-1 > 0)){
                positions.push(current_pos[i]-1) // check X-Y to UP by 2
            }
            else{
                positions.push(current_pos[i])
            }
            
            if ((current_pos[i]+2 <= 8)){
                positions.push(current_pos[i]+2) // check X-Y to DOWN by 1
            }
            else if ((current_pos[i]+1 <= 8)){
                positions.push(current_pos[i]+1) // check X-Y to DOWN by 2
            }  
            else{
                positions.push(current_pos[i])
            }       
        }
        const temp = positions[1]
        positions[1] = positions[2]
        positions [2] = temp
        return positions
    }

    movement_rule(First_blob,Second_blob){
        const blob = First_blob.split("r")[1].split("c")
        const sub_blob = Second_blob.split("r")[1].split("c")
            
        //blob[1] =blob.x 
        //blob[0] = blob.y
        const parent = [parseInt(blob[1]),parseInt(blob[0])]
        const child = [parseInt(sub_blob[1]),parseInt(sub_blob[0])]
        
        // Η διαφορά των blobs είναι ίση με 1 {clone} 
        // Η διαφορά των blobs είναι ίση με 2 {transfer}
        // Η διαφορά στων Υ  
        switch (Math.abs(parent[0] - child[0]))
            {
                case 1:
                    // doesn't require any action to be made
                    break;
        
                case 2:
                    // Move 
                    document.getElementById(First_blob).style.backgroundColor=""
                    break;
            }
            
            //Η διαφορα στον Χ
        switch (Math.abs(parent[1] - child[1]))
        {
            case 1:
                // doesn't require any action to be made
                break;
            case 2:
                // Move 
                document.getElementById(First_blob).style.backgroundColor= ""
                break;
        }
        
        // Prepare the data that will be tranfer to API
        var data = {
            operation : "update_board", // What API will do.
            start_x : parent[1],        // Starting_pos_X.
            start_y: parent[0],         // Starting_pos_Y.
            end_x : child[1],           // final_position_X.
            end_y : child[0],           // final_position_Y.
            color : player,             // The color of the player who play.
            game_id : localStorage.getItem("id"),  // The game_id that should change.
            change : 1                  // 1:Blob do 1 away -- 2: Blob go 2 away.  
        };
        
        
        if(document.getElementById(First_blob).style.backgroundColor == ""){
    
            // Modify change atribute to 2.  
            data.change = 2        
        }
        // Update table.
        calls.We_got_move(data)
    }
}



/* 
--------------------------------------------------------------------------------
              Create Variables that is needed for the game.
*/



// Initisialize objects that impliment certain game rule and actions.
const calls = new Calls()
const rules = new Rules()
const consume = new Consume()
const movement = new Movement()


// Initisialize both players
const P1 = "navy";           // Color of blob for player 1.
const P1_move = "royalblue"; // Color that indicates player 1 next playable move.

const P2 = "darkred";        // Color of blob for player 2.
const P2_move = "salmon";    // Color that indicates player 2 next playable move.

// Trackers for the player turns.
calls.get_current_turn();    
var player ;        
var player_move;


const turn = document.getElementById('tog')
const boxes = document.getElementsByClassName("box")

// Suporting variable which store the blob that player click to make an action.
var Parent_blob;
const username1 = localStorage.getItem("player1")
const username2 = localStorage.getItem("player2")
const resetBtn = document.getElementById("reset-btn")
const player1 = document.getElementById("player1").innerHTML = username1
const player2 = document.getElementById("player2").innerHTML = username2


/* 
--------------------------------------------------------------------------------
                   Main 'Trigger' functions of the game. 
*/


//resetBtn.addEventListener("click", Reset)

// Display the playable cells that a blob can be.
function playable_cells(e){
    
    if(e.target.style.backgroundColor === player){
        rules.clean_board()
        e.target.removeEventListener('click', playable_cells)
        e.target.addEventListener('click',regret)
        const area = movement.playable_area(e.target.id)
        Parent_blob = e.target.id
        area.forEach(element => {
            const blob_place = document.getElementById(element)
            if(blob_place.style.backgroundColor == ''){
                blob_place.style.backgroundColor = player_move
            }
            else {
                blob_place.style.pointerEvents= 'none'
            }
                
            blob_place.removeEventListener('click',playable_cells)
            blob_place.addEventListener('click',place_blob);
        })
    }
    else{
        console.log("DENIED!")
    }

}        
        
// Display new blob and impiment the game rules.
function place_blob(e){
            
    const main_blob_place = document.getElementById(e.target.id)
    main_blob_place.style.backgroundColor = player
        
    //API call that update 'moves' table.
        
        
    // Apllying rule of the game: movement.
    movement.movement_rule(Parent_blob,e.target.id)

    // 'Eat' enemy blolbs   
    consume.consume(e.target.id)
            
    // Clean board 
    rules.clean_board()
        
    // Check if game should end
    rules.end_game()
}
    
// Player can press again the cell it chose to "revert" the action.
function regret(e) {
    e.target.removeEventListener('click',regret)
    
    rules.clean_board()
}

//Resets the game.
function Reset(){
    calls.Create_new_board()
    calls.load_board(localStorage.getItem("id"))
    location.reload()
}

//Timeout to load the id of the game
setTimeout(()=>{calls.load_board(localStorage.getItem("id"))},1000)
