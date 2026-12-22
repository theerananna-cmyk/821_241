/*
object
*/
function calculation_grade(score) {
  let grade = "";
  if (score >= 80) {
    grade = "A";
  } else if (score >= 70) {
    grade = "B";
  } else if (score >= 60) {
    grade = "C";
  } else if (score >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }
  return grade;
}
//เรียกใช้ฟังก์ชัน
let grade1 = calculation_grade(80);
console.log(grade1);

let score = [10, 20, 30];

for (let index = 0; index < score.length; index++) {
  console.log("score", score[index]);
}

score.forEach((s) => {
  console.log("score", s);
});

const updatedScore = score.map((s) => s);
console.log("updatedScore", updatedScore);
