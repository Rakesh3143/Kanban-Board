# Kanban Board

A beautiful and modern Kanban board built with React, Vite, Material-UI, and drag-and-drop functionality.

## Features

- 📋 **Drag and Drop**: Move cards between columns with smooth animations
- 🎨 **Modern UI**: Clean and attractive design using Material-UI with Poppins font
- ➕ **CRUD Operations**: Add, edit, and delete cards and columns
- 🏷️ **Priority System**: Mark cards with low, medium, or high priority
- 📱 **Responsive Design**: Works great on desktop and mobile devices
- ⚡ **Fast Performance**: Built with Vite for lightning-fast development

## Technologies Used

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Material-UI (MUI)** - Beautiful React components
- **@dnd-kit** - Modern drag and drop library
- **Poppins Font** - Clean and modern typography
- **Emotion** - CSS-in-JS styling

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## Usage

### Adding Cards
- Click the "Add a card" button in any column
- Fill in the card title, description, and priority
- Click "Add Card" to create the card

### Moving Cards
- Simply drag and drop cards between columns
- Cards will smoothly animate during the move

### Editing Cards
- Click the three-dot menu (⋮) on any card
- Select "Edit Card" to modify the card details

### Managing Columns
- Click "Add Column" to create a new column
- Use the three-dot menu on column headers to edit or delete columns

## Project Structure

```
src/
├── components/
│   ├── KanbanBoard.jsx    # Main board component
│   ├── KanbanColumn.jsx   # Individual column component
│   └── KanbanCard.jsx     # Individual card component
├── hooks/
│   └── useKanban.js       # Custom hook for state management
├── theme.js               # Material-UI theme configuration
├── App.jsx                # Main app component
└── main.jsx               # App entry point
```

## Customization

The app uses a custom Material-UI theme that can be easily modified in `src/theme.js`. You can customize:

- Colors and typography
- Component styling
- Spacing and layout
- Animation effects

## License

MIT License - feel free to use this project for your own needs!