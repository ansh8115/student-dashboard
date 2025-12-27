

// basic students data (real classroom jaisa)
let students = [
  { roll: 1, name: "Rahul", class: "10-A", present: true },
  { roll: 2, name: "Neha", class: "10-A", present: false },
  { roll: 3, name: "Aman", class: "10-A", present: true },
  { roll: 4, name: "Pooja", class: "10-A", present: true },
  { roll: 5, name: "muskan", class: "10-A", present: true },
  { roll: 6, name: "prince", class: "10-A", present: false },
  { roll: 7, name: "abhinav", class: "10-A", present: true },
  { roll: 8, name: "shiwam", class: "10-A", present: false },
  { roll: 9, name: "anuj", class: "10-A", present: true },
  { roll: 10, name: "deepak", class: "10-A", present: false },
];

// table body element
const tableBody = document.getElementById("tableBody");

// table me students dikhane ka function
function loadStudents() {
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.roll}</td>
      <td>${student.name}</td>
      <td>${student.class}</td>
      <td>
        <button 
         class="status-btn ${student.present ? 'present' : 'absent'}"
         onclick="toggleAttendance(${index})">
         ${student.present ? "Present" : "Absent"}
        </button>
      </td>

      `;

    tableBody.appendChild(row);
  });
  updateCards();
}

// attendance toggle
function toggleAttendance(index) {
  students[index].present = !students[index].present;
  loadStudents();
}
function updateCards() {
  let total = students.length;
  let presentCount = students.filter(s => s.present).length;
  let absentCount = total - presentCount;
  let percent = Math.round((presentCount / total) * 100);

  document.getElementById("totalStudents").innerText = total;
  document.getElementById("presentStudents").innerText = presentCount;
  document.getElementById("absentStudents").innerText = absentCount;
  document.getElementById("attendancePercent").innerText = percent + "%";
}
loadStudents();

let selectedDate = new Date().toISOString().slice(0,10); // yyyy-mm-dd format

const dateInput = document.getElementById("attendanceDate");
dateInput.value = selectedDate;

dateInput.addEventListener("change", (e) => {
  selectedDate = e.target.value;
  loadStudents(); // new date ke hisaab se table load
});


