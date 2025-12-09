# Notes App with Tags - Day 66

A modern, feature-rich Notes application with tag management system, built as part of the 100 Days of Code challenge.

## Features

### Note Management
- **Create Notes** - Add new notes with title and content
- **Edit Notes** - Update existing notes
- **Delete Notes** - Remove notes with confirmation
- **Favorite Notes** - Mark important notes as favorites
- **Search** - Real-time search through notes
- **Filter** - Filter by All, Favorites, or Recent notes

### Tag System
- **Create Tags** - Add custom tags with color coding
- **Tag Notes** - Assign multiple tags to notes
- **Tag Filtering** - Filter notes by specific tags
- **Tag Counts** - See how many notes use each tag
- **Color Coding** - 8 predefined colors for visual organization
- **Tag Suggestions** - Smart suggestions when typing tags

### User Interface
- **Dark Theme** - Modern dark color scheme
- **Grid/List View** - Toggle between grid and list layouts
- **Responsive Design** - Works on all screen sizes
- **Empty States** - Helpful messages when no notes exist
- **Smooth Animations** - Polished interactions and transitions

### Data Persistence
- **Local Storage** - All notes and tags saved locally
- **Auto-save** - Changes saved automatically
- **Statistics** - Real-time count of notes and tags

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Inter)
- Local Storage API

## File Structure

```
day66-notes-app-with-tags/
├── index.html          # Main HTML structure
├── css/
│   └── styles.css      # All styles and responsive design
├── js/
│   └── script.js       # Application logic and functionality
└── README.md          # Documentation
```

## Features in Detail

### Note Creation & Editing
- Rich text editor for note content
- Title and content fields
- Favorite toggle
- Tag assignment with autocomplete
- Real-time tag suggestions

### Tag Management
- Create tags with custom names
- Choose from 8 color options
- Visual tag indicators
- Tag count per note
- Filter notes by tags

### Search & Filter
- Real-time search across titles and content
- Quick filters: All, Favorites, Recent
- Tag-based filtering
- Combined search and filter support

### View Options
- Grid view for visual browsing
- List view for compact display
- Toggle between views
- Responsive grid layout

## Usage

1. Open `index.html` in a modern web browser
2. Click "New Note" to create your first note
3. Add tags by typing in the tag input field
4. Use the sidebar to filter by tags or quick filters
5. Search for specific notes using the search bar
6. Mark important notes as favorites
7. Toggle between grid and list views

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Data Storage

All notes and tags are stored in the browser's local storage. This means:
- Data persists between sessions
- No server required
- Data is browser-specific
- Clear browser data will remove all notes

## Keyboard Shortcuts

- **Enter/Comma** in tag input - Add tag to note
- **Click outside modal** - Close modal
- **Search input** - Real-time filtering

## Future Enhancements

- Rich text formatting (bold, italic, etc.)
- Note categories/folders
- Export/Import functionality
- Note sharing
- Cloud sync
- Markdown support
- Note templates
- Reminders and due dates
- Note attachments
- Full-text search with highlighting

## Day 66 - 100 Days of Code Challenge

This project demonstrates:
- Complex state management
- Local storage integration
- Dynamic DOM manipulation
- Tag system implementation
- Search and filter functionality
- Modal interactions
- Responsive design
- Modern UI/UX patterns

---

Built with ❤️ as part of the 100 Days of Code challenge

