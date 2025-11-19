<?php
     namespace Connection;

     class connection{
          
          private $conn = null;


          public function __construct()
          {
               $db_server = "localhost:3333";
               $db_user="iee2020081";
               $db_pass = "Dipae30!";
               $db = "dummy_ergasia";
               
               if(gethostname()=='users.iee.ihu.gr') {
                    $this->conn = new \mysqli($db_server, $db_user, $db_pass, $db,
                    null,'/home/student/iee/2020/iee2020081/mysql/run/mysql.sock');
               } else {
                    $this->conn = new \mysqli($db_server, $db_user, $db_pass, $db);
               }
               
               if ($this->conn->connect_errno) {
                    echo "Failed to connect to MySQL: (" . 
                    $this->conn->connect_errno . ") " . $this->conn->connect_error;
               }  
          }

          public function getConnection(){
               return $this->conn;
          }
          
     

     }
?>