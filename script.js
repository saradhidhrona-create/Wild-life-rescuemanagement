let cases = JSON.parse(
    localStorage.getItem("wildlifeCases") || "[]"
);

const form = document.getElementById("rescueForm");

function saveCases() {
    localStorage.setItem(
        "wildlifeCases",
        JSON.stringify(cases)
    );
}

function updateDashboard() {
    document.getElementById("total").textContent =
        cases.length;

    document.getElementById("new").textContent =
        cases.filter(c => c.status === "New").length;

    document.getElementById("progress").textContent =
        cases.filter(c => c.status === "In Progress").length;

    document.getElementById("resolved").textContent =
        cases.filter(c => c.status === "Resolved").length;
}

function displayCases() {
    let list = document.getElementById("caseList");
    let search = document.getElementById("search")
        .value.toLowerCase();

    list.innerHTML = "";

    let filtered = cases.filter(c =>
        c.animal.toLowerCase().includes(search) ||
        c.location.toLowerCase().includes(search)
    );

    filtered.forEach(c => {
        let row = document.createElement("tr");

        [
            c.id,
            c.reporter,
            c.animal,
            c.location,
            c.urgency
        ].forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let statusCell = document.createElement("td");
        let statusSelect = document.createElement("select");

        ["New", "In Progress", "Resolved"].forEach(status => {
            let option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            statusSelect.appendChild(option);
        });

        statusSelect.value = c.status;

        statusSelect.addEventListener("change", () => {
            c.status = statusSelect.value;
            saveCases();
            updateDashboard();
        });

        statusCell.appendChild(statusSelect);
        row.appendChild(statusCell);

        let actionCell = document.createElement("td");
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            if (confirm("Delete this case?")) {
                cases = cases.filter(item => item.id !== c.id);
                saveCases();
                displayCases();
                updateDashboard();
            }
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        list.appendChild(row);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let newCase = {
        id: "WC-" + Date.now(),
        reporter: document.getElementById("reporter").value,
        animal: document.getElementById("animal").value,
        location: document.getElementById("location").value,
        urgency: document.getElementById("urgency").value,
        description: document.getElementById("description").value,
        status: "New"
    };

    cases.push(newCase);

    saveCases();
    displayCases();
    updateDashboard();

    alert("Wildlife Rescue Case Submitted Successfully!");

    form.reset();
});

document.getElementById("search")
    .addEventListener("input", displayCases);

displayCases();
updateDashboard();