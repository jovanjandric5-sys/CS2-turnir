function renderLiga() {

  let standings = {};

  teams.forEach(t => {
    standings[t] = { wins: 0, losses: 0, points: 0 };
  });

  let scheduleHTML = "<tr><th>Vrijeme</th><th>Meč</th></tr>";
  let resultsHTML = "<tr><th>Meč</th><th>Rezultat</th></tr>";

  matches.forEach(m => {

    scheduleHTML += `<tr><td>${m.time}</td><td>${m.team1} vs ${m.team2}</td></tr>`;
    resultsHTML += `<tr><td>${m.team1} vs ${m.team2}</td><td>${m.score1} - ${m.score2}</td></tr>`;

    if (m.score1 > m.score2) {
      standings[m.team1].wins++;
      standings[m.team1].points += 3;
      standings[m.team2].losses++;
    } else {
      standings[m.team2].wins++;
      standings[m.team2].points += 3;
      standings[m.team1].losses++;
    }

  });

  if (document.getElementById("schedule")) {
    document.getElementById("schedule").innerHTML = scheduleHTML;
    document.getElementById("results").innerHTML = resultsHTML;
  }

  let sorted = Object.entries(standings)
    .sort((a,b) => b[1].points - a[1].points);

  let tableHTML = "<tr><th>#</th><th>Tim</th><th>Pobjede</th><th>Porazi</th><th>Bodovi</th></tr>";

  sorted.forEach((t,i) => {
    tableHTML += `<tr>
      <td>${i+1}</td>
      <td>${t[0]}</td>
      <td>${t[1].wins}</td>
      <td>${t[1].losses}</td>
      <td>${t[1].points}</td>
    </tr>`;
  });

  if (document.getElementById("standings")) {
    document.getElementById("standings").innerHTML = tableHTML;
  }

  return sorted;
}

function renderPlayoff() {
  let sorted = renderLiga();

  let top8 = sorted.slice(0,8);

  let html = "<h2>Četvrtfinale</h2>";

  for (let i=0; i<8; i+=2) {
    html += `<p>${top8[i][0]} vs ${top8[i+1][0]}</p>`;
  }

  document.getElementById("bracket").innerHTML = html;
}

renderLiga();
renderPlayoff();