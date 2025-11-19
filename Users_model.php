<?php

    namespace Models;

    class users {

        private $db = null;

        public function __construct($db)
        {
            $this->db = $db;
        }
    
        // GetAll 
        public function fetch_score(){
            $statement = 
            '   SELECT score,username
                FROM users;
            ';

            try {   
                $stmt = $this->db->prepare($statement);
                $stmt->execute();
                $res = $stmt->get_result();
                $r = $res->fetch_all(MYSQLI_ASSOC);
                return $r;
            } catch (\mysqli_sql_exception $e) {
                exit($e->getMessage());
            }
        }

        public function logout($username, $password){
            $statement = 
            '   SELECT * 
                FROM users
                Where username = ? 
                and password = MD5(CONCAT("to_diko_mas", ?))
                and connected = 1;
            ';
            $statement2 = 
            '   UPDATE users
                SET connected = 0
                WHERE username = ? 
                and password = MD5(CONCAT("to_diko_mas", ?));';

            try {   
                $stmt = $this->db->prepare($statement);
                $stmt->bind_param("ss",$username, $password);
                $stmt->execute();
                $res = $stmt->get_result();
                $r = $res->fetch_all(MYSQLI_ASSOC);
                if(!empty($r)){
                    $stmt2 = $this->db->prepare($statement2);
                    $stmt2->bind_param("ss",$username, $password);
                    $stmt2->execute();
                }
                else{
                    $r='[{"username": "", "password": ""}]';
                    return $r;
                }
                return $r;
            } catch (\mysqli_sql_exception $e) {
                exit($e->getMessage());
            }
        }

        public function logout_all(){
            $statement = 
            '   UPDATE users
                SET connected = 0;
                ';

            try {   
                $stmt = $this->db->prepare($statement);
                $stmt->execute();
                $res = $stmt->get_result();
                return "Users are logout";
            } catch (\mysqli_sql_exception $e) {
                exit($e->getMessage());
            }
        }

        public function finduser($username, $password){
            $statement = 
            '   SELECT * 
                FROM users
                Where username = ? 
                and password = MD5(CONCAT("to_diko_mas", ?))
                and connected = 0;
            ';
            $statement2 = 
            '   UPDATE users
                SET connected = 1
                WHERE username = ? 
                and password = MD5(CONCAT("to_diko_mas", ?));';

            try {   
                $stmt = $this->db->prepare($statement);
                $stmt->bind_param("ss",$username, $password);
                $stmt->execute();
                $res = $stmt->get_result();
                $r = $res->fetch_all(MYSQLI_ASSOC);
                if(!empty($r)){
                    $stmt2 = $this->db->prepare($statement2);
                    $stmt2->bind_param("ss",$username, $password);
                    $stmt2->execute();
                }
                else{
                    $r='[{"username": "", "password": ""}]';
                    return $r;
                }
                return json_encode($r);
            } catch (\mysqli_sql_exception $e) {
                exit($e->getMessage());
            }
        }

        public function newuser($username, $password){
            $statement = 
            'INSERT INTO users (username, password)
            VALUES (
                ?,
                MD5(CONCAT("to_diko_mas", ?))
            );
            ';

            try {   
                $stmt = $this->db->prepare($statement);
                $stmt->bind_param("ss",$username,$password);
                $stmt->execute();
                $stmt = "User posted";
                return $stmt;
            } catch (\mysqli_sql_exception $e) {
                exit($e->getMessage());
            }
        }

        public function set_score($player){
            $statement =
            'UPDATE users
            SET score = score+1
            WHERE username = ?;
            ';
            try {   
                $stmt = $this->db->prepare($statement);
                $stmt->bind_param("s",$player);
                $stmt->execute();
                $stmt = "Score updated";
                return $stmt;
            } catch (\mysqli_sql_exception $e) {
                exit($e->getMessage());
            }
        }

    }
?>