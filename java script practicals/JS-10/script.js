fetch("students.json")
  .then(response => {
    if (!response.ok) {
      throw new Error("Failed to load student data.");
    }
    return response.json();
  })
  .then(data => {
    const tableBody = document.querySelector("#studentTable tbody");

    data.forEach(student => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>${student.grade}</td>
      `;
      tableBody.appendChild(row);
    });
  })
  .catch(error => {
    console.error(error);
    document.querySelector(".container").innerHTML = "<h3>⚠️ Error loading student data.</h3>";
  });
