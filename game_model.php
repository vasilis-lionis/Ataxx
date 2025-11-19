<?php

    namespace Models;

    class game {

        private $db = null;

        public function __construct($db){
            $this->db = $db;
        }
    
        public function get_board($id){
            $statement = 
            "SELECT X,Y,piece 
            FROM board
            WHERE game_id = ?";
            try {
                $stmt = $this->db->prepare($statement);
                $stmt->bind_param("i",$id);
                $stmt->execute();
                $res = $stmt->get_result();
                $r = $res->fetch_all(MYSQLI_ASSOC);
                return $r;
            }
            catch (\mysqli_sql_exception $e){
                exit($e-> getMessage());
            }
            
        
        }
        
        public function piece_moved($data){ 
                
                $statement=
                'UPDATE board
                 SET piece = ?
                 WHERE X = ? and Y=?
                 and game_id = ?';

                try {      
                    $stmt = $this->db->prepare($statement);

                    // Set the new piece into player's color
                    $stmt->bind_param("siii",
                        $data['color'],$data["end_x"],
                        $data["end_y"],$data['game_id']);
                    $stmt->execute();

                    if($data["change"] == 2){
                        $data['color'] = " ";
                        $statement = 
                        'UPDATE board
                         SET piece = ?
                         WHERE X = ? and Y=?
                         and game_id = ?';

                        $stmt = $this->db->prepare($statement);

                        // Set first blob to null (no color)
                        $stmt->bind_param("siii",
                            $data['color'],$data["start_x"],
                            $data["start_y"],$data['game_id']); 
                        $stmt->execute();
                        
                        
                    }
                    return "Board updated";
                } catch (\mysqli_sql_exception $e) {
                    exit($e->getMessage());
                }  
        }

        public function get_id($data){

            $statement = 
            'SELECT game_id as id,status
                FROM game_status 
                where (player_1 =  ? or player_2 = ?) 
	            and (player_1 =  ? or player_2 =  ?) ';
            try {
                $stmt = $this->db->prepare($statement);
                $stmt->bind_param("ssss",
                    $data["player_1"],$data["player_1"],
                    $data["player_2"],$data["player_2"]);
                $stmt->execute();
                $res = $stmt->get_result();
                $r = $res->fetch_all(MYSQLI_ASSOC);

                if(!$r){
                    return "No matches";
                }
                else if($r[0]["status"] == "Ended"){
                    return "Ended";
                }
                else{
                    return $r[0]["id"];
                }
            
            }
            catch (\mysqli_sql_exception $e){
                exit($e-> getMessage());
            }            
        }

        public function new_board($data){

            $id = $this->get_next_id() + 1;

            try{

                // Create a record for the new board.
                $statement = 
                'INSERT INTO game_status (game_id,`status`,result,
                                            last_modified,player_1,player_2)
                 VALUES(?,?,?,NOW(), ?, ? );
                ';
            
                $stmt = $this->db->prepare($statement);
                $stmt->bind_param("issss",$id,$data["status"],
                    $data['player_turn'],$data["player_1"],$data["player_2"]);
                $stmt->execute();


                // Create new board.
                $statement = 
                "INSERT INTO board (game_id,X,Y,piece) 
                 SELECT ?, X,Y,piece 
                 FROM empty_board";

                $stmt = $this->db->prepare($statement);
                $stmt->bind_param("i",$id);
                $stmt->execute();
            
            }catch (\mysqli_sql_exception $e){
                exit($e->getMessage());
            }

            return $id;
        }

        public function change_turn($data){

            $statment = 
            "UPDATE game_status
             SET result= ? ,last_modified = NOW()
             Where game_id = ?" ;
            try{
                $stmt = $this->db->prepare($statment);
                $stmt->bind_param("si",$data['next_turn'],$data['game_id']);
                $stmt->execute();

                return "Turn change";
            }catch (\mysqli_sql_exception $e){
                exit($e->getMessage());
            }
            
        }

        public function get_turn($data){

            $statment = 
            "SELECT result as turn
             FROM game_status
             WHERE game_id = ?
            " ;
            try{
                $stmt = $this->db->prepare($statment);
                $stmt->bind_param("i",$data['game_id']);
                $stmt->execute();
                $r = $stmt->get_result();
                $res = $r->fetch_all(MYSQLI_ASSOC);

                return $res[0];
            }catch (\mysqli_sql_exception $e){
                exit($e->getMessage());
            }
            
        }

        private function get_next_id(){
            $statement = 
            'SELECT max(game_id) as id
             FROM game_status
            ';

            try {
                $stmt = $this->db->prepare($statement);
                // $stmt->bind_param("i",$id);
                $stmt->execute();
                $res = $stmt->get_result();
                $r = $res->fetch_all(MYSQLI_ASSOC);
                
                return $r[0]["id"];
            }catch (\mysqli_sql_exception $e){
                exit($e->getMessage());
            }            
        }

        public function change_status($data){
            $statment = 
            "UPDATE game_status
             SET status = ? ,last_modified = NOW()
             Where game_id = ?" ;

            try {
                $stmt = $this->db->prepare($statment);
                $stmt->bind_param("si",$data['status'],$data['game_id']);
                $stmt->execute();
                
                return "Status Changed";
            }catch (\mysqli_sql_exception $e){
                exit($e->getMessage());
            }            
        }

        public function erase($data){

            $statment = 
            "DELETE 
             FROM game_status
             WHERE game_id = ?
            ";

            try {
                $stmt = $this->db->prepare($statment);
                $stmt->bind_param("i",$data['game_id']);
                $stmt->execute();

                $statment = 
                "DELETE 
                FROM board
                WHERE game_id = ?
                ";

                $stmt = $this->db->prepare($statment);
                $stmt->bind_param("i",$data['game_id']);
                $stmt->execute();
                
                return "GAME HAS BEEN DELETED SUCCESFULLY";
            }catch (\mysqli_sql_exception $e){
                exit($e->getMessage());
            }
        }
    }
?>