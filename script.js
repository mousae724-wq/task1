document.getElementById('gradeForm').addEventListener('submit', function(e){
  e.preventDefault();

  let name = document.getElementById('studentName').value;
  let g1 = parseFloat(document.getElementById('g1').value);
  let g2 = parseFloat(document.getElementById('g2').value);
  let g3 = parseFloat(document.getElementById('g3').value);
  let g4 = parseFloat(document.getElementById('g4').value);
  let attend = parseFloat(document.getElementById('attendance').value);

  let total = g1 + g2 + g3 + g4;
  let avg = total / 4;

  let grade = "";
  if(avg >= 95) grade = "A+";
  else if(avg >= 90) grade = "A";
  else if(avg >= 85) grade = "B+";
  else if(avg >= 80) grade = "B";
  else if(avg >= 75) grade = "C+";
  else if(avg >= 70) grade = "C";
  else if(avg >= 65) grade = "D+";
  else if(avg >= 60) grade = "D";
  else grade = "F";

  let status = (avg >= 60 && attend >= 75) ? "ناجح ✅" : "راسب ❌";

  document.getElementById('resName').textContent = name;
  document.getElementById('resTotal').textContent = total;
  document.getElementById('resAvg').textContent = avg.toFixed(2);
  document.getElementById('resGrade').textContent = grade;
  document.getElementById('resAttend').textContent = attend + "%";
  document.getElementById('resStatus').textContent = status;
  document.getElementById('resultBox').style.display = "block";
});
