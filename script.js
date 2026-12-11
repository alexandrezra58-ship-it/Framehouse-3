// Runs on every page: shows Sign in / user name + Sign out in the menu.
const area = document.getElementById("authArea");
let auth = null, signOutFn = null, onAuth = null;
try {
  ({ auth } = await import("./firebase-config.js"));
  ({ signOut: signOutFn, onAuthStateChanged: onAuth } =
    await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"));
} catch (e) { console.warn("Firebase not available:", e.message); }

function render(user) {
  if (!area) return;
  area.textContent = "";
  if (!user) {
    const a = document.createElement("a"); a.href = "signin.html"; a.textContent = "Sign in";
    area.append(a); return;
  }
  const pill = document.createElement("span"); pill.className = "user-pill";
  if (user.photoURL) { const img = document.createElement("img"); img.src = user.photoURL; img.alt = ""; pill.append(img); }
  const name = document.createElement("span"); name.textContent = (user.displayName || user.email || "Account").split(" ")[0];
  const out = document.createElement("a"); out.href = "#"; out.textContent = "Sign out";
  out.onclick = async ev => { ev.preventDefault(); try { await signOutFn(auth); } catch (e) {} location.href = "index.html"; };
  pill.append(name, out); area.append(pill);
}
if (auth && onAuth) onAuth(auth, render); else render(null);
