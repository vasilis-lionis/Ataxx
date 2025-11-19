<?php

    namespace Controllers;

    require("Model/Users_model.php");
    use Models\users;

    class usersController {


        private $model = null;
        private $db = null;
        private $Data = null;
        private $Operation = null;

        public function __construct($db,$data)
        {
            $this->db = $db;
            $this->Data = $data;
            $this->Operation = $data["operation"];

            $this->model = new users($this->db);
        }

        public function processRequest(){
            switch($this->Operation){
                case 'login':
                    $response = $this->find_user();
                    return $response['body'];
                    break;
                case 'login':
                    $response = $this->find_user();
                    return $response['body'];
                    break;
                case 'logout':
                    $response = $this->logout();
                    return $response['body'];
                    break;
                case 'logout_all':
                    $response = $this->logout_all();
                    return $response['body'];
                    break;
                case 'create':
                    //POST handler -- file handle all POST requests.
                    $response = $this->create_user();
                    return $response['body'];
                    break;
                case 'update_score':
                    $response = $this->set_score();
                    return $response['body'];
                    break;
                case 'fetch_score':
                    $response = $this->fetch_score();
                    return $response['body'];
                    break;
                default :
                    $response = "Error";
                    echo "<h1>Exoyme ema</h1>";   
            }
            header($response['status_code_header']);
            header("Access-Control-Allow-Origin: *");
        }

        private function find_user(){
            
            $result = $this->model->finduser($this->Data["username"],$this->Data["password"]);                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = $result;
            return $response;
        }

        private function logout(){
            $result = $this->model->logout($this->Data["username"],$this->Data["password"]);                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
            
        }

        private function logout_all(){
            $result = $this->model->logout_all();                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
            
        }

        private function create_user(){
            $result = $this->model->newuser($this->Data["username"],$this->Data["password"]);                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
            
        }

        private function set_score(){
            $result = $this->model->set_score($this->Data["username"]);                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
            
        }

        private function fetch_score(){
            $result = $this->model->fetch_score();                
            $response['status_code_header'] = 'HTTP/1.1 200 OK';
            $response['body'] = json_encode($result);
            return $response;
            
        }
    }
    
      

?>
