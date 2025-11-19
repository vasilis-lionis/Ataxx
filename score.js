async function fetchScores() {
     const score = await fetch("http://localhost/ADISE/API/users/index.php",{
          method : 'POST',
          headers : {
               'Content-Type': 'application/json'
          },
          body: JSON.stringify({
               operation: "fetch_score"
          })
     })
     .then(response => response.json())

     sortDescending(score,'score');
}

document.getElementById("back").addEventListener("click",Menu_Assign)

function Menu_Assign(){
     if (confirm('Επιστροφή')) {
          location.assign("../Lobby/lobby.html");
     }
}

function updateTable(scores) {
     const scoreTable = document.getElementById('score-table');
     const scoreBody = document.getElementById('score-body');
     const loadingDiv = document.getElementById('loading');

     // Clear existing rows
     scoreBody.innerHTML = '';

     // Populate table rows
     scores.forEach(score => {
         const row = document.createElement('tr');

         const nameCell = document.createElement('td');
         nameCell.textContent = score.username;
         row.appendChild(nameCell);

         const scoreCell = document.createElement('td');
         scoreCell.textContent = score.score;
         row.appendChild(scoreCell);

         scoreBody.appendChild(row);
     });

     // Hide loading message and show table
     loadingDiv.style.display = 'none';
     scoreTable.style.display = 'table';
}

function sortDescending(arr, key) {
    const scores  = arr.sort((a, b) => b[key] - a[key]);
    updateTable(scores)
}

 // Fetch scores on page load
 document.addEventListener('DOMContentLoaded', fetchScores);