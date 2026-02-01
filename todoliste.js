
const links = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".right-bar");

links.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        links.forEach(l => l.classList.remove("active"));
        sections.forEach(s => s.classList.remove("active"));
        link.classList.add("active");
        document.querySelector(link.getAttribute("href")).classList.add("active");
    });
});

const button = document.getElementById("btn");
button.addEventListener("click", () => {});

const addButton = document.getElementById("btn");
const container = document.getElementById("tache");
const conteur = document.getElementById("nombre");

conteur.textContent = container.querySelectorAll(".tacheCarre").length;

function couleurAleatoire() {
    const couleurs = ["#3E3E9C", "#2563eb", "#9C3E3E", "#9333ea", "#db2777"];
    return couleurs[Math.floor(Math.random() * couleurs.length)];
}

addButton.addEventListener("click", () => {
    const box = document.createElement("div");
    box.className = "tacheCarre";
    box.style.background = couleurAleatoire();

    const textarea = document.createElement("textarea");
    textarea.placeholder = "Écrire une tâche...";
    textarea.rows = 2;

    const createBtn = document.createElement("button");
    createBtn.textContent = "Créer";
    createBtn.style.display = "none";
    createBtn.style.width = "50px";
    createBtn.style.height = "25px";
    createBtn.style.backgroundColor = "#ff6a2b";
    createBtn.style.color = "white";
    createBtn.style.border = "none";
    createBtn.style.borderRadius = "4px";
    createBtn.style.cursor = "pointer";
    createBtn.style.paddingLeft = "9px";
    createBtn.style.fontSize = "10px";

    textarea.addEventListener("input", () => {
        createBtn.style.display = textarea.value.trim() ? "block" : "none";
    });

    createBtn.addEventListener("click", () => {
        let nombreTaches = parseInt(conteur.textContent);
        nombreTaches += 1;
        conteur.textContent = nombreTaches;

        box.innerHTML = "";

        const text = document.createElement("p");
        text.textContent = textarea.value;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.style.marginRight = "10px";

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                box.style.backgroundColor = "#3AED2B";
                box.style.opacity = "0.4";
                editBtn.disabled = true;
            } else {
                box.style.background = couleurAleatoire();
                box.style.opacity = "";
                editBtn.disabled = false;
            }
        });

        text.prepend(checkbox);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Modifier";
        editBtn.style.width = "60px";
        editBtn.style.height = "25px";
        editBtn.style.backgroundColor = "#ff6a2b";
        editBtn.style.color = "white";
        editBtn.style.border = "none";
        editBtn.style.borderRadius = "4px";
        editBtn.style.cursor = "pointer";
        editBtn.style.fontSize = "10px";

        editBtn.addEventListener("click", () => {
            const modifTextarea = document.createElement("textarea");
            modifTextarea.value = text.textContent;

            const saveBtn = document.createElement("button");
            saveBtn.textContent = "Enregistrer";
            saveBtn.style.backgroundColor = "#ff6a2b";
            saveBtn.style.color = "white";
            saveBtn.style.border = "none";
            saveBtn.style.borderRadius = "4px";
            saveBtn.style.cursor = "pointer";
            saveBtn.style.width = "90px";
            saveBtn.style.height = "25px";
            saveBtn.style.fontSize = "10px";

            saveBtn.addEventListener("click", () => {
                const check = document.createElement("input");
                check.type = "checkbox";
                check.style.marginRight = "10px";

                check.addEventListener("change", () => {
                    if (check.checked) {
                        box.style.backgroundColor = "#3AED2B";
                        box.style.opacity = "0.4";
                        editBtn.disabled = true;
                        conteur -= 1;
                        
                    } else {
                        box.style.background = couleurAleatoire();
                        box.style.opacity = "";
                        editBtn.disabled = false;
                        conteur += 1;
                    }
                    conteur.textContent = conteur;
                });

                text.textContent = modifTextarea.value;
                box.replaceChildren(check, text, buttonsContainer);
            });

            box.replaceChildren(modifTextarea, saveBtn);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Supprimer";
        deleteBtn.style.backgroundColor = "#ff6a2b";
        deleteBtn.style.color = "white";
        deleteBtn.style.border = "none";
        deleteBtn.style.borderRadius = "4px";
        deleteBtn.style.cursor = "pointer";
        deleteBtn.style.fontSize = "10px";
        deleteBtn.style.width = "80px";
        deleteBtn.style.height = "25px";

        deleteBtn.addEventListener("click", () => {
            box.remove();
            let nombreTaches = parseInt(conteur.textContent);
            nombreTaches -= 1;
            conteur.textContent = nombreTaches;
        });

        const buttonsContainer = document.createElement("div");
        buttonsContainer.appendChild(editBtn);
        buttonsContainer.appendChild(deleteBtn);

        box.appendChild(text);
        box.appendChild(buttonsContainer);
    });

    box.appendChild(textarea);
    box.appendChild(createBtn);
    container.insertBefore(box, addButton);
});

