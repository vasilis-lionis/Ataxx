<?php

    namespace Controllers;

    require("Model/game_model.php");
    use Models\game;

    class gameController {
        
        private $model = null;
        private $db = null;

        private $Operation = null;
        private $data = null;

        public function __construct($db,$data){
            $this->db = $db;
            $this->data = $data;
            $this->Operation = $data["operation"];
            

            $this->model = new game($this->db);
        }

        public function processRequest(){              
            switch($this->Operation){
                case "new_board":
                    $response = $this->new_board();
                    return $response['body'];
                    //$this->Operation = "re-create_board";
                    break;

                case "re-create_board":
                    $response = $this->get_board();
                    return $response['body'];
                    break;

                case "update_board":
                    $response = $this->move_piece();
                    return $response['body'];
                    break;

                case "id":
                    $response = $this->playable_ids();
                    return $response['body'];
                    break;

                case "turn":
                    $response = $this->change_turn();
                    return $response['body'];
                    break;

                case "get_turn":
                    $response = $this->get_turn();
                    return $response['body'];
                    break;

                case "change_board_status":
                    $response = $this->change_status();
                    return $response['body'];
                    break;

                case "destroy":
                    $response = $this->destroy();
                    return $response["body"];
                    break;
                
                default : 
                    echo "<h1>Exoume thema</h1>";   
            }
        }

        private function get_board(){
            $result = $this->model->get_board($this -> data['game_id']);           
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
        }

        private function playable_ids(){
            $result = $this->model->get_id($this->data);                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
        }

        private function destroy(){
            $result = $this->model->erase($this->data);                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
        }

        private function move_piece(){
            $result = $this->model->piece_moved($this->data);                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
        } 

        private function new_board(){
            $result = $this->model->new_board($this->data);                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
        }

        private function change_turn(){
            $result = $this->model->change_turn($this->data);
            $response['status_code_header'] = "HTTP/1.1 200 OK";
            $response['body'] = json_encode($result);
            return $response;
        }

        private function get_turn(){
            $result = $this->model->get_turn($this->data);
            $response['status_code_header'] = "HTTP/1.1 200 OK";
            $response['body'] = json_encode($result);
            return $response;
        }

        private function change_status(){
            $result = $this->model->change_status($this->data);
            $response['status_code_header'] = "HTTP/1.1 200 OK";
            $response['body'] = json_encode($result);
            return $response;
        }

    }
    
      

?>
