// === Hämta element från HTML ===
const loginInput = document.getElementById("Inloggning");       // Inmatningsfält för användarnamn
const loginBtn = document.getElementById("LogginBtn");          // Logga in-knapp
const logoutBtn = document.getElementById("LogoutBtn");         // Logga ut-knapp
const welcomeMessage = document.getElementById("welcomeMessage"); // Välkomstmeddelande
const createSection = document.getElementById("creatSection");  // Sektion för att skapa inlägg
const postContainer = document.getElementById("postCantainer"); // Behållare för alla inlägg
const postBtn = document.getElementById("postBtn");             // Skapa inlägg-knapp
const titleInput = document.getElementById("Title");            // Titel-inmatning
const contentInput = document.getElementById("content");        // Innehåll-inmatning
const clearBtn = document.getElementById("clearBtn");           // Rensa alla inlägg-knapp

// === Kolla om användare redan är inloggad ===
let currentUser = localStorage.getItem("username");
if (currentUser) {
  showLoggedIn(currentUser); // Visa inloggad vy om användare finns
}

// === Logga in ===
loginBtn.addEventListener("click", () => {
  const username = loginInput.value.trim();
  if (username === "") {
    alert("Skriv ett användarnamn!");
    return;
  }

  localStorage.setItem("username", username); // Spara användarnamn i localStorage
  showLoggedIn(username); // Uppdatera vy
});

// === Logga ut ===
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("username"); // Ta bort användarnamn
  currentUser = null;
  loginInput.value = "";
  welcomeMessage.textContent = "Välkommen!";
  createSection.style.display = "none"; // Dölj inläggssektion
});

// === Visa när man är inloggad ===
function showLoggedIn(username) {
  currentUser = username;
  welcomeMessage.textContent = `Hej ${username}!`;
  createSection.style.display = "flex"; // Visa inläggssektion
}

// === Skapa inlägg ===
postBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!currentUser) {
    alert("Du måste logga in för att skapa inlägg!");
    return;
  }
  if (title === "" || content === "") {
    alert("Titel och innehåll får inte vara tomma!");
    return;
  }

  const now = new Date();
  const dateTime = now.toLocaleString("sv-SE", {
    dateStyle: "short",
    timeStyle: "medium",
  });

  const post = {
    username: currentUser,
    title,
    content,
    date: dateTime,
  };

  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.unshift(post); // Lägg till nytt inlägg överst
  localStorage.setItem("posts", JSON.stringify(posts));

  titleInput.value = "";
  contentInput.value = "";

  showPosts(); // Uppdatera visning
});

// === Visa alla inlägg ===
function showPosts() {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];
  postContainer.innerHTML = "";

  if (posts.length === 0) {
    postContainer.innerHTML =
      "<p style='color:white;text-align:center;'>Inga inlägg ännu...</p>";
    return;
  }

  posts.forEach((p) => {
    const div = document.createElement("div");
    div.classList.add("post");

    // === Inläggsstruktur ===
    const titleElement = document.createElement("h3");
    titleElement.textContent = p.title;

    const contentElement = document.createElement("p");
    contentElement.textContent = p.content;

    const timestamp = document.createElement("small");
    timestamp.textContent = `Av ${p.username} – ${p.date}`;

    // === Gilla/Ogilla-knappar ===
    let likes = 0;
    let dislikes = 0;

    const likeContainer = document.createElement("div");
    likeContainer.classList.add("likes");

    const likeBtn = document.createElement("button");
    likeBtn.textContent = `👍 ${likes}`;
    likeBtn.addEventListener("click", () => {
      likes++;
      likeBtn.textContent = `👍 ${likes}`;
    });

    const dislikeBtn = document.createElement("button");
    dislikeBtn.textContent = `👎 ${dislikes}`;
    dislikeBtn.addEventListener("click", () => {
      dislikes++;
      dislikeBtn.textContent = `👎 ${dislikes}`;
    });

    likeContainer.appendChild(likeBtn);
    likeContainer.appendChild(dislikeBtn);

    // === Kommentarssektion ===
    const commentSection = document.createElement("div");
    commentSection.classList.add("comment-section");

    const commentTitle = document.createElement("h4");
    commentTitle.textContent = "💬 Kommentarer:";

    const commentList = document.createElement("div");
    commentList.classList.add("comment-list");

    const commentInput = document.createElement("input");
    commentInput.type = "text";
    commentInput.placeholder = "Skriv en kommentar...";

    const commentBtn = document.createElement("button");
    commentBtn.textContent = "Skicka";

    commentBtn.addEventListener("click", () => {
      const commentText = commentInput.value.trim();
      if (commentText === "") return;

      const comment = document.createElement("p");
      comment.classList.add("comment");
      comment.textContent = `${currentUser || "Anonym"}: ${commentText}`;

      commentList.appendChild(comment);
      commentInput.value = "";
    });

    commentSection.appendChild(commentTitle);
    commentSection.appendChild(commentList);
    commentSection.appendChild(commentInput);
    commentSection.appendChild(commentBtn);

    // === Lägg till allt i inlägget ===
    div.appendChild(titleElement);
    div.appendChild(contentElement);
    div.appendChild(timestamp);
    div.appendChild(likeContainer);
    div.appendChild(commentSection);

    postContainer.appendChild(div); // Visa inlägget
  });
}

// === Rensa alla inlägg ===
clearBtn.addEventListener("click", () => {
  const confirmClear = confirm("Vill du verkligen rensa alla inlägg?");
  if (confirmClear) {
    localStorage.removeItem("posts"); // Ta bort alla inlägg
    showPosts(); // Uppdatera visning
  }
});

// === Ladda inlägg när sidan öppnas ===
showPosts();