import type { User, UserSearchFilters } from "../types/api";
import { userSearchApi } from "../api/userSearchApi";
import userSearchResultsRender from "../render/userSearchResultsRender";

export default function assignTaskModalListeners(currentUserId: number): void {
  const taskNameInput = document.querySelector<HTMLInputElement>("#assign-task-name");
  const searchField = document.querySelector<HTMLSelectElement>("#assign-search-field");
  const searchValue = document.querySelector<HTMLInputElement>("#assign-search-value");
  const searchBtn = document.querySelector<HTMLButtonElement>("#assign-search-btn");
  const searchResults = document.querySelector<HTMLDivElement>("#assign-search-results");
  const selectedUserDiv = document.querySelector<HTMLDivElement>("#assign-selected-user");
  const submitBtn = document.querySelector<HTMLButtonElement>("#assign-task-submit");
  const modalMessage = document.querySelector<HTMLDivElement>("#assign-modal-message");
  const modalEl = document.querySelector<HTMLElement>("#assign-task-modal");

  if (
    !taskNameInput || !searchField || !searchValue || !searchBtn ||
    !searchResults || !selectedUserDiv || !submitBtn || !modalMessage || !modalEl
  ) return;

  let selectedUser: User | null = null;

  function updateSubmitBtn(): void {
    if (!submitBtn || !taskNameInput) return;
    const hasName = taskNameInput.value.trim() !== "";
    submitBtn.disabled = !(hasName && selectedUser !== null);
  }

  taskNameInput.addEventListener("input", updateSubmitBtn);

  searchBtn.addEventListener("click", async () => {
    const field = searchField.value;
    const value = searchValue.value.trim();

    if (!value) {
      searchResults.innerHTML = "<p class=\"text-warning\">Digite um valor para buscar.</p>";
      return;
    }

    const filters: UserSearchFilters = { [field]: value };

    try {
      const result = await userSearchApi(filters, 1, 10);
      userSearchResultsRender(result, (user) => {
        selectedUser = user;
        selectedUserDiv.textContent = `Atribuir para: ${user.name} (${user.email})`;
        updateSubmitBtn();
      });
    } catch {
      searchResults.innerHTML = "<p class=\"text-danger\">Erro ao buscar usuários.</p>";
    }
  });

  submitBtn.addEventListener("click", async () => {
    const taskName = taskNameInput.value.trim();
    if (!taskName) return;
    if (!selectedUser) return;

    const targetUserId = selectedUser.id;
    const targetUserName = selectedUser.name;

    try {
      const { taskCreateApi } = await import("../api/taskCreateApi");
      await taskCreateApi(targetUserId, { name: taskName });

      const modal = (window as typeof window & { bootstrap: { Modal: { getInstance: (el: Element | null) => { hide(): void } | null } } }).bootstrap.Modal.getInstance(modalEl);
      modal?.hide();

      taskNameInput.value = "";
      searchValue.value = "";
      searchResults.innerHTML = "";
      selectedUserDiv.textContent = "";
      selectedUser = null;
      submitBtn.disabled = true;

      const tasksContainer = document.querySelector("#tasks-container");
      if (!tasksContainer) {
        window.alert(`Tarefa criada e atribuída para ${targetUserName}!`);
        return;
      }
      const alertEl = document.createElement("div");
      alertEl.className = "alert alert-success alert-dismissible fade show mt-2";
      alertEl.role = "alert";
      alertEl.innerHTML = `Tarefa criada e atribuída para <strong>${targetUserName}</strong>!
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar"></button>`;
      tasksContainer.prepend(alertEl);

      if (targetUserId === currentUserId) {
        const { default: tasksListRender } = await import("../render/tasksListRender");
        await tasksListRender(currentUserId);
      }
    } catch {
      modalMessage.innerHTML = "<p class=\"text-danger\">Erro ao criar a tarefa. Tente novamente.</p>";
    }
  });

  modalEl.addEventListener("hidden.bs.modal", () => {
    taskNameInput.value = "";
    searchValue.value = "";
    searchResults.innerHTML = "";
    selectedUserDiv.textContent = "";
    modalMessage.innerHTML = "";
    selectedUser = null;
    submitBtn.disabled = true;
  });
}
