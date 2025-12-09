// Notes App with Tags
class NotesApp {
  constructor() {
    this.notes = this.loadNotes();
    this.tags = this.loadTags();
    this.currentFilter = "all";
    this.currentView = "grid";
    this.selectedTag = null;
    this.currentNoteId = null;
    this.selectedTagColor = "#6366f1";

    this.init();
  }

  init() {
    this.renderNotes();
    this.renderTags();
    this.updateStats();
    this.attachEventListeners();
  }

  // Local Storage
  loadNotes() {
    const stored = localStorage.getItem("notes");
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Initialize with demo data
      const demoNotes = this.getDemoNotes();
      localStorage.setItem("notes", JSON.stringify(demoNotes));
      return demoNotes;
    }
  }

  saveNotes() {
    localStorage.setItem("notes", JSON.stringify(this.notes));
    this.updateStats();
  }

  loadTags() {
    const stored = localStorage.getItem("tags");
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Initialize with demo tags
      const demoTags = this.getDemoTags();
      localStorage.setItem("tags", JSON.stringify(demoTags));
      return demoTags;
    }
  }

  saveTags() {
    localStorage.setItem("tags", JSON.stringify(this.tags));
    this.updateStats();
  }

  // Demo Data
  getDemoTags() {
    const now = new Date().toISOString();
    return [
      {
        id: "tag1",
        name: "Work",
        color: "#6366f1",
        createdAt: now,
      },
      {
        id: "tag2",
        name: "Personal",
        color: "#8b5cf6",
        createdAt: now,
      },
      {
        id: "tag3",
        name: "Ideas",
        color: "#10b981",
        createdAt: now,
      },
      {
        id: "tag4",
        name: "Important",
        color: "#ef4444",
        createdAt: now,
      },
      {
        id: "tag5",
        name: "Learning",
        color: "#06b6d4",
        createdAt: now,
      },
    ];
  }

  getDemoNotes() {
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const twoDaysAgo = new Date(now);
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);

    return [
      {
        id: "note1",
        title: "Project Planning Meeting Notes",
        content:
          "Discussed the new feature roadmap for Q1. Key points:\n- User authentication system\n- Dashboard redesign\n- Mobile app beta testing\n- Performance optimization tasks\n\nAction items: Review design mockups by Friday.",
        tags: ["tag1", "tag4"],
        favorite: true,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
      },
      {
        id: "note2",
        title: "Weekend Trip Ideas",
        content:
          "Places to visit this summer:\n1. Mountain hiking trail - 3 hours drive\n2. Beach resort - perfect for relaxation\n3. City museum - new art exhibition\n4. Local food festival - happening next month\n\nNeed to book accommodations soon!",
        tags: ["tag2"],
        favorite: false,
        createdAt: yesterday.toISOString(),
        updatedAt: yesterday.toISOString(),
      },
      {
        id: "note3",
        title: "JavaScript Tips & Tricks",
        content:
          "Useful JavaScript patterns I learned:\n\n- Array destructuring: const [first, ...rest] = array\n- Optional chaining: user?.profile?.name\n- Nullish coalescing: value ?? defaultValue\n- Template literals for dynamic strings\n- Arrow functions for concise code\n\nPractice these in next project!",
        tags: ["tag5", "tag3"],
        favorite: true,
        createdAt: twoDaysAgo.toISOString(),
        updatedAt: twoDaysAgo.toISOString(),
      },
      {
        id: "note4",
        title: "Shopping List",
        content:
          "Grocery shopping:\n- Milk\n- Eggs\n- Bread\n- Fresh vegetables\n- Chicken breast\n- Pasta\n- Olive oil\n\nAlso need:\n- Laundry detergent\n- Paper towels",
        tags: ["tag2"],
        favorite: false,
        createdAt: weekAgo.toISOString(),
        updatedAt: weekAgo.toISOString(),
      },
      {
        id: "note5",
        title: "App Feature Ideas",
        content:
          "Brainstorming session notes:\n\n1. Dark mode toggle - high priority\n2. Export notes to PDF\n3. Note sharing via link\n4. Rich text editor with markdown\n5. Note templates\n6. Reminder notifications\n7. Tag-based organization (already implemented!)\n8. Search with filters\n\nVote on top 3 features for next sprint.",
        tags: ["tag3", "tag1"],
        favorite: false,
        createdAt: yesterday.toISOString(),
        updatedAt: yesterday.toISOString(),
      },
      {
        id: "note6",
        title: "Daily Standup Notes",
        content:
          "Team standup - Monday:\n\nCompleted:\n- Fixed login bug\n- Updated documentation\n- Code review for PR #123\n\nIn Progress:\n- Implementing new API endpoint\n- Writing unit tests\n\nBlockers:\n- Waiting for design assets\n- Need clarification on requirements",
        tags: ["tag1", "tag4"],
        favorite: false,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
      },
      {
        id: "note7",
        title: "Book Recommendations",
        content:
          "Books to read:\n\n1. 'Clean Code' by Robert Martin - Software development\n2. 'The Pragmatic Programmer' - Career growth\n3. 'Design Patterns' - Architecture\n4. 'Atomic Habits' - Personal development\n\nStart with 'Clean Code' - highly recommended by team lead.",
        tags: ["tag5", "tag2"],
        favorite: true,
        createdAt: twoDaysAgo.toISOString(),
        updatedAt: twoDaysAgo.toISOString(),
      },
      {
        id: "note8",
        title: "Quick Reminder",
        content:
          "Don't forget:\n- Call dentist for appointment\n- Submit expense report\n- Review project proposal\n- Update resume\n- Schedule team meeting",
        tags: ["tag4"],
        favorite: false,
        createdAt: yesterday.toISOString(),
        updatedAt: yesterday.toISOString(),
      },
    ];
  }

  // Stats
  updateStats() {
    document.getElementById("total-notes").textContent = this.notes.length;
    document.getElementById("total-tags").textContent = this.tags.length;
  }

  // Notes Management
  createNote(noteData) {
    const note = {
      id: Date.now().toString(),
      title: noteData.title || "Untitled Note",
      content: noteData.content || "",
      tags: noteData.tags || [],
      favorite: noteData.favorite || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.notes.unshift(note);
    this.saveNotes();
    this.renderNotes();
    return note;
  }

  updateNote(id, noteData) {
    const noteIndex = this.notes.findIndex((n) => n.id === id);
    if (noteIndex !== -1) {
      this.notes[noteIndex] = {
        ...this.notes[noteIndex],
        ...noteData,
        updatedAt: new Date().toISOString(),
      };
      this.saveNotes();
      this.renderNotes();
      return this.notes[noteIndex];
    }
    return null;
  }

  deleteNote(id) {
    this.notes = this.notes.filter((n) => n.id !== id);
    this.saveNotes();
    this.renderNotes();
  }

  toggleFavorite(id) {
    const note = this.notes.find((n) => n.id === id);
    if (note) {
      note.favorite = !note.favorite;
      this.saveNotes();
      this.renderNotes();
    }
  }

  // Tags Management
  createTag(name, color) {
    const tag = {
      id: Date.now().toString(),
      name: name.trim(),
      color: color,
      createdAt: new Date().toISOString(),
    };

    // Check if tag already exists
    const existingTag = this.tags.find(
      (t) => t.name.toLowerCase() === tag.name.toLowerCase()
    );
    if (existingTag) {
      return existingTag;
    }

    this.tags.push(tag);
    this.saveTags();
    this.renderTags();
    return tag;
  }

  deleteTag(id) {
    // Remove tag from all notes
    this.notes.forEach((note) => {
      note.tags = note.tags.filter((tagId) => tagId !== id);
    });

    // Remove tag from tags list
    this.tags = this.tags.filter((t) => t.id !== id);
    this.saveTags();
    this.saveNotes();
    this.renderTags();
    this.renderNotes();
  }

  getTagById(id) {
    return this.tags.find((t) => t.id === id);
  }

  getTagCount(id) {
    return this.notes.filter((note) => note.tags.includes(id)).length;
  }

  // Filtering
  getFilteredNotes() {
    let filtered = [...this.notes];

    // Search filter
    const searchTerm = document
      .getElementById("search-input")
      .value.toLowerCase()
      .trim();
    if (searchTerm) {
      filtered = filtered.filter(
        (note) =>
          note.title.toLowerCase().includes(searchTerm) ||
          note.content.toLowerCase().includes(searchTerm)
      );
    }

    // Tag filter
    if (this.selectedTag) {
      filtered = filtered.filter((note) => note.tags.includes(this.selectedTag));
    }

    // Quick filters
    switch (this.currentFilter) {
      case "favorites":
        filtered = filtered.filter((note) => note.favorite);
        break;
      case "recent":
        filtered = filtered.sort(
          (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
        );
        filtered = filtered.slice(0, 10);
        break;
      default:
        // Sort by updated date
        filtered = filtered.sort(
          (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
        );
    }

    return filtered;
  }

  // Rendering
  renderNotes() {
    const container = document.getElementById("notes-container");
    const filteredNotes = this.getFilteredNotes();

    if (filteredNotes.length === 0) {
      container.innerHTML = `
        <div class="empty-state" id="empty-state">
          <div class="empty-icon">
            <i class="fas fa-sticky-note"></i>
          </div>
          <h2>No notes found</h2>
          <p>${
            document.getElementById("search-input").value.trim()
              ? "Try a different search term"
              : "Create your first note to get started"
          }</p>
          <button class="btn-primary" id="empty-new-note-btn">
            <i class="fas fa-plus"></i>
            Create Note
          </button>
        </div>
      `;

      const emptyBtn = document.getElementById("empty-new-note-btn");
      if (emptyBtn) {
        emptyBtn.addEventListener("click", () => this.openNoteModal());
      }
      return;
    }

    const viewClass = this.currentView === "grid" ? "notes-grid" : "notes-list";
    container.innerHTML = `<div class="${viewClass}" id="notes-view"></div>`;

    const notesView = document.getElementById("notes-view");
    filteredNotes.forEach((note) => {
      const noteElement = this.createNoteElement(note);
      notesView.appendChild(noteElement);
    });
  }

  createNoteElement(note) {
    const div = document.createElement("div");
    div.className = `note-card ${note.favorite ? "note-card--favorite" : ""}`;
    div.innerHTML = `
      <div class="note-header">
        <h3 class="note-title">${this.escapeHtml(note.title)}</h3>
        <div class="note-actions">
          <button class="btn-note-action btn-note-action--favorite ${
            note.favorite ? "active" : ""
          }" data-action="favorite" data-id="${note.id}" title="Toggle Favorite">
            <i class="fas fa-star"></i>
          </button>
          <button class="btn-note-action" data-action="edit" data-id="${
            note.id
          }" title="Edit">
            <i class="fas fa-edit"></i>
          </button>
          <button class="btn-note-action" data-action="delete" data-id="${
            note.id
          }" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
      <div class="note-content">${this.escapeHtml(note.content)}</div>
      <div class="note-footer">
        <div class="note-tags">
          ${note.tags
            .map((tagId) => {
              const tag = this.getTagById(tagId);
              if (!tag) return "";
              return `<span class="note-tag" style="background: ${tag.color}">
              ${this.escapeHtml(tag.name)}
            </span>`;
            })
            .join("")}
        </div>
        <div class="note-meta">
          <span>${this.formatDate(note.updatedAt)}</span>
        </div>
      </div>
    `;

    // Add click handler to open note
    div.addEventListener("click", (e) => {
      if (!e.target.closest(".note-actions")) {
        this.openNoteModal(note.id);
      }
    });

    // Add action handlers
    div.querySelectorAll(".btn-note-action").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const action = btn.getAttribute("data-action");
        const id = btn.getAttribute("data-id");

        switch (action) {
          case "favorite":
            this.toggleFavorite(id);
            break;
          case "edit":
            this.openNoteModal(id);
            break;
          case "delete":
            this.openDeleteModal(id);
            break;
        }
      });
    });

    return div;
  }

  renderTags() {
    const container = document.getElementById("tags-list");
    container.innerHTML = "";

    if (this.tags.length === 0) {
      container.innerHTML = `
        <p style="color: var(--text-tertiary); font-size: 0.875rem; text-align: center; padding: 1rem;">
          No tags yet. Create one to get started!
        </p>
      `;
      return;
    }

    this.tags.forEach((tag) => {
      const tagElement = document.createElement("div");
      tagElement.className = `tag-item ${
        this.selectedTag === tag.id ? "tag-item--active" : ""
      }`;
      tagElement.innerHTML = `
        <div class="tag-item-left" data-tag-id="${tag.id}">
          <span class="tag-color" style="background: ${tag.color}"></span>
          <span class="tag-name">${this.escapeHtml(tag.name)}</span>
        </div>
        <span class="tag-count">${this.getTagCount(tag.id)}</span>
      `;

      tagElement
        .querySelector(".tag-item-left")
        .addEventListener("click", () => {
          if (this.selectedTag === tag.id) {
            this.selectedTag = null;
          } else {
            this.selectedTag = tag.id;
          }
          this.renderTags();
          this.renderNotes();
        });

      container.appendChild(tagElement);
    });
  }

  // Modals
  openNoteModal(noteId = null) {
    const modal = document.getElementById("note-modal");
    const titleInput = document.getElementById("note-title");
    const contentInput = document.getElementById("note-content");
    const favoriteCheckbox = document.getElementById("note-favorite");
    const tagsInput = document.getElementById("tags-input");
    const tagInput = document.getElementById("tag-input");
    const modalTitle = document.getElementById("modal-title");

    this.currentNoteId = noteId;

    if (noteId) {
      const note = this.notes.find((n) => n.id === noteId);
      if (note) {
        modalTitle.textContent = "Edit Note";
        titleInput.value = note.title;
        contentInput.value = note.content;
        favoriteCheckbox.checked = note.favorite;
        this.renderNoteTags(note.tags);
      }
    } else {
      modalTitle.textContent = "New Note";
      titleInput.value = "";
      contentInput.value = "";
      favoriteCheckbox.checked = false;
      tagsInput.innerHTML = "";
    }

    tagInput.value = "";
    modal.classList.add("active");
    titleInput.focus();
  }

  closeNoteModal() {
    const modal = document.getElementById("note-modal");
    modal.classList.remove("active");
    this.currentNoteId = null;
  }

  renderNoteTags(tagIds) {
    const container = document.getElementById("tags-input");
    container.innerHTML = "";

    tagIds.forEach((tagId) => {
      const tag = this.getTagById(tagId);
      if (tag) {
        const tagElement = document.createElement("div");
        tagElement.className = "tag-input-tag";
        tagElement.style.background = tag.color;
        tagElement.innerHTML = `
          <span>${this.escapeHtml(tag.name)}</span>
          <button class="tag-input-tag-remove" data-tag-id="${tagId}">
            <i class="fas fa-times"></i>
          </button>
        `;

        tagElement
          .querySelector(".tag-input-tag-remove")
          .addEventListener("click", (e) => {
            e.stopPropagation();
            const id = tagId;
            const note = this.notes.find((n) => n.id === this.currentNoteId);
            if (note) {
              note.tags = note.tags.filter((t) => t !== id);
              this.renderNoteTags(note.tags);
            }
          });

        container.appendChild(tagElement);
      }
    });
  }

  openTagModal() {
    const modal = document.getElementById("tag-modal");
    const nameInput = document.getElementById("tag-name-input");
    const colorOptions = document.querySelectorAll(".color-option");

    nameInput.value = "";
    colorOptions.forEach((option) => {
      option.classList.remove("active");
      if (option.getAttribute("data-color") === this.selectedTagColor) {
        option.classList.add("active");
      }
    });

    modal.classList.add("active");
    nameInput.focus();
  }

  closeTagModal() {
    const modal = document.getElementById("tag-modal");
    modal.classList.remove("active");
  }

  openDeleteModal(noteId) {
    const modal = document.getElementById("delete-modal");
    modal.classList.add("active");
    this.currentNoteId = noteId;
  }

  closeDeleteModal() {
    const modal = document.getElementById("delete-modal");
    modal.classList.remove("active");
    this.currentNoteId = null;
  }

  // Event Listeners
  attachEventListeners() {
    // New note buttons
    document
      .getElementById("new-note-btn")
      .addEventListener("click", () => this.openNoteModal());

    // Filter buttons
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".filter-btn")
          .forEach((b) => b.classList.remove("filter-btn--active"));
        btn.classList.add("filter-btn--active");
        this.currentFilter = btn.getAttribute("data-filter");
        this.selectedTag = null;
        this.renderTags();
        this.renderNotes();
      });
    });

    // Search
    document.getElementById("search-input").addEventListener("input", () => {
      const clearBtn = document.getElementById("clear-search");
      if (document.getElementById("search-input").value.trim()) {
        clearBtn.style.display = "flex";
      } else {
        clearBtn.style.display = "none";
      }
      this.renderNotes();
    });

    document.getElementById("clear-search").addEventListener("click", () => {
      document.getElementById("search-input").value = "";
      document.getElementById("clear-search").style.display = "none";
      this.renderNotes();
    });

    // View toggle
    document.getElementById("view-toggle").addEventListener("click", () => {
      this.currentView = this.currentView === "grid" ? "list" : "grid";
      const icon = document.querySelector("#view-toggle i");
      icon.className =
        this.currentView === "grid" ? "fas fa-list" : "fas fa-th";
      this.renderNotes();
    });

    // Note modal
    document.getElementById("close-modal").addEventListener("click", () => {
      this.closeNoteModal();
    });

    document.getElementById("cancel-note").addEventListener("click", () => {
      this.closeNoteModal();
    });

    document.getElementById("save-note").addEventListener("click", () => {
      this.saveNote();
    });

    // Tag input
    const tagInput = document.getElementById("tag-input");
    tagInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === ",") {
        e.preventDefault();
        this.addTagToNote(tagInput.value.trim());
        tagInput.value = "";
      }
    });

    tagInput.addEventListener("input", () => {
      this.showTagSuggestions(tagInput.value.trim());
    });

    // Tag modal
    document.getElementById("add-tag-btn").addEventListener("click", () => {
      this.openTagModal();
    });

    document.getElementById("close-tag-modal").addEventListener("click", () => {
      this.closeTagModal();
    });

    document.getElementById("cancel-tag").addEventListener("click", () => {
      this.closeTagModal();
    });

    document.getElementById("save-tag").addEventListener("click", () => {
      this.saveTag();
    });

    document.querySelectorAll(".color-option").forEach((option) => {
      option.addEventListener("click", () => {
        document
          .querySelectorAll(".color-option")
          .forEach((o) => o.classList.remove("active"));
        option.classList.add("active");
        this.selectedTagColor = option.getAttribute("data-color");
      });
    });

    // Delete modal
    document.getElementById("cancel-delete").addEventListener("click", () => {
      this.closeDeleteModal();
    });

    document.getElementById("confirm-delete").addEventListener("click", () => {
      if (this.currentNoteId) {
        this.deleteNote(this.currentNoteId);
        this.closeDeleteModal();
      }
    });

    // Close modals on backdrop click
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.classList.remove("active");
        }
      });
    });
  }

  addTagToNote(tagName) {
    if (!tagName) return;

    let tag = this.tags.find(
      (t) => t.name.toLowerCase() === tagName.toLowerCase()
    );

    if (!tag) {
      tag = this.createTag(tagName, this.selectedTagColor);
    }

    const note = this.notes.find((n) => n.id === this.currentNoteId);
    if (note && !note.tags.includes(tag.id)) {
      note.tags.push(tag.id);
      this.renderNoteTags(note.tags);
    }
  }

  showTagSuggestions(query) {
    const container = document.getElementById("tags-suggestions");
    container.innerHTML = "";

    if (!query) {
      return;
    }

    const suggestions = this.tags.filter(
      (tag) =>
        tag.name.toLowerCase().includes(query.toLowerCase()) &&
        (!this.currentNoteId ||
          !this.notes
            .find((n) => n.id === this.currentNoteId)
            .tags.includes(tag.id))
    );

    suggestions.slice(0, 5).forEach((tag) => {
      const suggestion = document.createElement("div");
      suggestion.className = "tag-suggestion";
      suggestion.style.borderColor = tag.color;
      suggestion.textContent = tag.name;
      suggestion.addEventListener("click", () => {
        this.addTagToNote(tag.name);
        document.getElementById("tag-input").value = "";
        container.innerHTML = "";
      });
      container.appendChild(suggestion);
    });
  }

  saveNote() {
    const title = document.getElementById("note-title").value.trim();
    const content = document.getElementById("note-content").value.trim();
    const favorite = document.getElementById("note-favorite").checked;
    const tagElements = document.querySelectorAll(".tag-input-tag");
    const tags = Array.from(tagElements).map((el) => {
      return el.querySelector(".tag-input-tag-remove").getAttribute("data-tag-id");
    });

    if (!title && !content) {
      alert("Please enter a title or content for your note.");
      return;
    }

    if (this.currentNoteId) {
      this.updateNote(this.currentNoteId, { title, content, tags, favorite });
    } else {
      this.createNote({ title, content, tags, favorite });
    }

    this.closeNoteModal();
  }

  saveTag() {
    const name = document.getElementById("tag-name-input").value.trim();

    if (!name) {
      alert("Please enter a tag name.");
      return;
    }

    this.createTag(name, this.selectedTagColor);
    this.closeTagModal();
  }

  // Utilities
  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return date.toLocaleDateString();
  }
}

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  new NotesApp();
});

