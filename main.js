const DEFAULT_USERNAME = "octocat";

const form = document.getElementById("search-form");
const usernameInput = document.getElementById("username");
const statusText = document.getElementById("status");
const profileSection = document.getElementById("profile");

const avatar = document.getElementById("avatar");
const nameElement = document.getElementById("name");
const loginElement = document.getElementById("login");
const bioElement = document.getElementById("bio");
const reposElement = document.getElementById("repos");
const followersElement = document.getElementById("followers");
const followingElement = document.getElementById("following");
const profileLink = document.getElementById("profile-link");

function setStatus(message, type = "") {
  statusText.textContent = message;
  statusText.className = type ? `status ${type}` : "status";
}

function formatUsername(username) {
  return username.trim().replace(/^@/, "");
}

function renderProfile(user) {
  avatar.src = user.avatar_url;
  avatar.alt = `Avatar de ${user.login}`;
  nameElement.textContent = user.name || user.login;
  loginElement.textContent = `@${user.login}`;
  bioElement.textContent = user.bio || "Este perfil nao possui biografia cadastrada.";
  reposElement.textContent = user.public_repos;
  followersElement.textContent = user.followers;
  followingElement.textContent = user.following;
  profileLink.href = user.html_url;
  profileSection.hidden = false;
}

async function loadGitHubProfile(username) {
  const formattedUsername = formatUsername(username);

  if (!formattedUsername) {
    setStatus("Informe um nome de usuario valido.", "error");
    profileSection.hidden = true;
    return;
  }

  setStatus("Carregando dados do GitHub...");
  profileSection.hidden = true;

  try {
    const response = await fetch(`https://api.github.com/users/${formattedUsername}`);

    if (!response.ok) {
      throw new Error("Nao foi possivel localizar esse perfil.");
    }

    const user = await response.json();

    renderProfile(user);
    setStatus(`Perfil de ${user.login} carregado com sucesso.`);
  } catch (error) {
    setStatus(error.message || "Ocorreu um erro ao buscar o perfil.", "error");
    profileSection.hidden = true;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  loadGitHubProfile(usernameInput.value);
});

usernameInput.value = DEFAULT_USERNAME;
loadGitHubProfile(DEFAULT_USERNAME);
