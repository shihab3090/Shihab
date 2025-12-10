// ===== FACULTY SLIDER =====
const facultyCards = document.querySelectorAll('.faculty-card');
let currentIndex = 0;

function showFaculty(index) {
  facultyCards.forEach((card, i) => {
    card.classList.toggle('active', i === index);
  });
}

document.getElementById('nextFaculty').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % facultyCards.length;
  showFaculty(currentIndex);
});

// Auto slide every 5s
setInterval(() => {
  currentIndex = (currentIndex + 1) % facultyCards.length;
  showFaculty(currentIndex);
}, 5000);

// ===== LOAD MORE COURSES =====
const loadMoreBtn = document.getElementById('loadMore');
const courseContainer = document.getElementById('courseTables');

let loaded = false;
loadMoreBtn.addEventListener('click', () => {
  if (!loaded) {
    const newTable = document.createElement('div');
    newTable.classList.add('semester-block', 'hidden-table');
    newTable.innerHTML = `
      <h3>Level 3: Advanced Projects</h3>
      <table class="course-table">
        <tr><th>Code</th><th>Course Title</th><th>Credits</th></tr>
        <tr><td>0613-411</td><td>Game Analysis & Development</td><td>3</td></tr>
        <tr><td>0613-413</td><td>AR/VR Development</td><td>3</td></tr>
      </table>`;
    courseContainer.appendChild(newTable);
    newTable.style.display = 'block';
    loadMoreBtn.textContent = "Show Less";
    loaded = true;
  } else {
    courseContainer.removeChild(courseContainer.lastChild);
    loadMoreBtn.textContent = "Load More";
    loaded = false;
  }
});
