// 待辦清單使用瀏覽器的 localStorage 保存資料。
const STORAGE_KEY = 'todo-list-items';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const remainingCount = document.getElementById('remaining-count');
const clearCompletedButton = document.getElementById('clear-completed');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
const filterButtons = document.querySelectorAll('.filter-button');
const themePreferenceKey = 'todo-theme-preference';
const filterPreferenceKey = 'todo-filter-preference';
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

let todos = loadTodos();
let activeFilter = loadFilterPreference();
let themePreference = loadThemePreference();

// 讀取並檢查已保存的資料，避免格式錯誤的項目影響清單。
function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((todo) =>
      todo &&
      typeof todo.id === 'string' &&
      typeof todo.text === 'string' &&
      typeof todo.completed === 'boolean'
    );
  } catch (error) {
    console.warn('讀取待辦清單失敗，將以空清單開始。', error);
    return [];
  }
}

// 將目前的清單狀態保存到瀏覽器。
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// 取得並驗證使用者上次選擇的篩選條件。
function loadFilterPreference() {
  try {
    const preference = localStorage.getItem(filterPreferenceKey);
    return ['all', 'active', 'completed'].includes(preference) ? preference : 'all';
  } catch (error) {
    console.warn('讀取篩選條件失敗，將使用「全部」。', error);
    return 'all';
  }
}

// 更新篩選按鈕的選中狀態。
function applyFilterPreference(filter) {
  filterButtons.forEach((filterButton) => {
    filterButton.setAttribute('aria-pressed', String(filterButton.dataset.filter === filter));
  });
}

// 安全保存篩選條件；儲存失敗時仍可在目前頁面套用篩選。
function saveFilterPreference(filter) {
  try {
    localStorage.setItem(filterPreferenceKey, filter);
  } catch (error) {
    console.warn('保存篩選條件失敗，目前頁面仍會套用所選篩選。', error);
  }
}

// 取得使用者手動選擇的主題；沒有設定時回傳 null。
function loadThemePreference() {
  try {
    const preference = localStorage.getItem(themePreferenceKey);
    return preference === 'light' || preference === 'dark' ? preference : null;
  } catch (error) {
    console.warn('讀取主題設定失敗，將跟隨作業系統設定。', error);
    return null;
  }
}

// 套用主題並同步切換按鈕的圖示與文字。
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeLabel.textContent = isDark ? '淺色模式' : '深色模式';
  themeToggle.setAttribute('aria-pressed', String(isDark));
}

// 依照目前資料更新清單、空狀態與未完成數量。
function render() {
  list.replaceChildren();

  const visibleTodos = todos.filter((todo) => {
    if (activeFilter === 'active') return !todo.completed;
    if (activeFilter === 'completed') return todo.completed;
    return true;
  });

  visibleTodos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = todo.completed ? 'todo-item completed' : 'todo-item';
    item.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.setAttribute('aria-label', `標記「${todo.text}」為完成`);

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'btn-delete';
    deleteButton.textContent = '刪除';
    deleteButton.setAttribute('aria-label', `刪除「${todo.text}」`);

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  emptyState.hidden = visibleTodos.length > 0;
  if (todos.length === 0) {
    emptyState.textContent = '還沒有任何待辦事項,新增一個吧!';
  } else if (activeFilter === 'active' && visibleTodos.length === 0) {
    emptyState.textContent = '沒有未完成的待辦事項。';
  } else if (activeFilter === 'completed' && visibleTodos.length === 0) {
    emptyState.textContent = '目前沒有已完成的事項。項目仍保留在清單中，可切回「全部」查看。';
  }
  remainingCount.textContent = `未完成:${todos.filter((todo) => !todo.completed).length} 項`;
  const completedCount = todos.filter((todo) => todo.completed).length;
  clearCompletedButton.disabled = completedCount === 0;
  clearCompletedButton.setAttribute(
    'aria-label',
    completedCount === 0
      ? '目前沒有已完成的待辦事項可清除'
      : `清除全部 ${completedCount} 個已完成的待辦事項`
  );
}

// 清除所有已完成項目，並在刪除前取得使用者確認。
function clearCompletedTodos() {
  const completedCount = todos.filter((todo) => todo.completed).length;
  if (completedCount === 0) return;

  const confirmed = window.confirm(`確定要清除全部 ${completedCount} 個已完成的待辦事項嗎？`);
  if (!confirmed) return;

  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
}

// 新增一筆待辦事項。
function addTodo(text) {
  todos.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    text,
    completed: false,
  });
  saveTodos();
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  addTodo(text);
  input.value = '';
  input.focus();
});

themeToggle.addEventListener('click', () => {
  themePreference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(themePreferenceKey, themePreference);
  applyTheme(themePreference);
});

systemTheme.addEventListener('change', (event) => {
  if (!themePreference) {
    applyTheme(event.matches ? 'dark' : 'light');
  }
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    saveFilterPreference(activeFilter);
    applyFilterPreference(activeFilter);
    render();
  });
});

clearCompletedButton.addEventListener('click', clearCompletedTodos);

list.addEventListener('change', (event) => {
  if (!event.target.matches('input[type="checkbox"]')) return;

  const item = event.target.closest('.todo-item');
  const todo = todos.find((entry) => entry.id === item.dataset.id);
  if (!todo) return;

  todo.completed = event.target.checked;
  saveTodos();
  render();
});

list.addEventListener('click', (event) => {
  const deleteButton = event.target.closest('.btn-delete');
  if (!deleteButton) return;

  const item = deleteButton.closest('.todo-item');
  todos = todos.filter((todo) => todo.id !== item.dataset.id);
  saveTodos();
  render();
});

applyTheme(themePreference ?? (systemTheme.matches ? 'dark' : 'light'));
applyFilterPreference(activeFilter);
render();
