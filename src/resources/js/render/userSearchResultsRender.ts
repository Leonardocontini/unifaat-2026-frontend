import type { User, PaginatedResponse } from "../types/api";

export default function userSearchResultsRender(
  results: PaginatedResponse<User>,
  onChoose: (user: User) => void
): void {
  const container = document.querySelector<HTMLDivElement>("#assign-search-results");
  if (!container) return;

  container.innerHTML = "";

  if (results.data.length === 0) {
    container.innerHTML = "<p class=\"text-muted\">Nenhum usuário encontrado.</p>";
    return;
  }

  const header = document.createElement("p");
  header.className = "text-muted small mb-2";
  header.textContent = `${results.total} usuário(s) encontrado(s)`;
  container.append(header);

  const list = document.createElement("ul");
  list.className = "list-group";

  results.data.forEach((user) => {
    const location = user.city && user.state
      ? `${user.city} / ${user.state}`
      : user.city ?? user.state ?? "—";

    const jobTitle = user.job_title ?? "—";

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-start gap-2";

    const info = document.createElement("div");
    info.innerHTML = `
      <strong>${user.name}</strong><br>
      <span class="text-muted small">${user.email}</span><br>
      <span class="text-muted small">${jobTitle} &bull; ${location}</span>
    `;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm btn-outline-primary flex-shrink-0";
    btn.textContent = "Escolher";
    btn.addEventListener("click", () => onChoose(user));

    li.append(info, btn);
    list.append(li);
  });

  container.append(list);
}
