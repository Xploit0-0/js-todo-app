let darkMode = false;
let toggle = document.getElementById("toggle")
let inputName = document.getElementById("inputname");
let displayName = document.getElementById("displayname");
let noteInput = document.getElementById("noteInput");
let num = 1;

function addnote(notetxt) {
    const noteId = "note" + num;
    const btnId = noteId + "btn";

    let note = document.createElement("div");
    note.className = "note";
    note.id = noteId;
    note.innerText = notetxt;

    if (darkMode) {
        note.classList.add("darkmode");
    }

    let deleteBtn = document.createElement("button");
    deleteBtn.className = "btn";
    deleteBtn.id = btnId;

    const img = document.createElement("img");
    img.src = "/img/cross.png";
    img.className = "btn"
    img.alt = "Delete";
    img.width = 20;
    img.height = 20;

    deleteBtn.appendChild(img);

    deleteBtn.addEventListener("click", () => {
        note.remove();
    });

    // Add the button to the note
    note.appendChild(deleteBtn);

    // Add the note to the notes container
    let notesContainer = document.getElementById("notes");
    notesContainer.appendChild(note);

    num += 1;
}


function updateNotesDarkMode() {
    const notes = document.querySelectorAll('.note');
    notes.forEach(note => {
        note.classList.toggle("darkmode");
    });
}


inputName.addEventListener("input", () => {
    displayName.innerText = inputName.value;
});

noteInput.addEventListener("submit", (event) => {
    event.preventDefault();
    let notetext = document.getElementById("text").value;
    addnote(notetext);
});


toggle.addEventListener("change", () => {
    document.body.classList.toggle("darkmode");
    updateNotesDarkMode();
    darkMode = !darkMode;

});
