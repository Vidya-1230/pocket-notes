# Pocket Notes

A React-based note-taking application that allows users to create groups and add notes to them. The app is fully responsive and works seamlessly on both desktop and mobile devices.

## Features

- **Create Groups**: Create note groups with custom names and colors
- **Add Notes**: Add notes to selected groups with timestamps
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Local Storage**: All data is saved locally in the browser
- **Real-time Updates**: Notes appear instantly when added
- **Mobile Navigation**: Smooth transitions between groups and notes on mobile

## Design

This application matches the exact Figma design specifications provided, featuring:
- Clean, modern UI with proper color schemes
- Responsive layout that adapts to different screen sizes
- Intuitive navigation with back buttons on mobile
- Professional typography and spacing
- Smooth animations and transitions

## Setup Instructions

### Prerequisites

Make sure you have Node.js and npm installed on your computer:
- Node.js (version 14 or higher)
- npm (comes with Node.js)

You can download Node.js from [https://nodejs.org/](https://nodejs.org/)

### Installation

1. **Extract the project files:**
   Extract the pocket-notes.zip file to your desired location

2. **Navigate to the project directory:**
   ```bash
   cd pocket-notes
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

## How to Run

1. **Start the development server:**
   ```bash
   npm start
   ```

2. **Open your browser:**
   The app will automatically open at `http://localhost:3000`

3. **If it doesn't open automatically:**
   Manually navigate to `http://localhost:3000` in your browser

## Project Structure

```
pocket-notes/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.js
│   │   ├── NotesPanel.js
│   │   └── CreateGroupModal.js
│   ├── App.js
│   ├── index.js
│   └── styles.css
├── package.json
└── README.md
```

## Usage

### Creating a Group
1. Click the "+" button in the sidebar header
2. Enter a group name
3. Select a color from the available options
4. Click "Create"

### Adding Notes
1. Select a group from the sidebar
2. Type your note in the text area at the bottom
3. Press Enter or click the send button
4. Your note will appear with a timestamp

### Mobile Usage
- On mobile devices, the app shows either the groups list or the notes panel
- Use the back arrow to navigate between views
- All functionality works seamlessly on touch devices

## Browser Compatibility

This app works on all modern browsers including:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Local Storage

All your groups and notes are saved locally in your browser. This means:
- Your data persists between browser sessions
- Data is specific to each browser/device
- Clearing browser data will remove all notes

## Troubleshooting

### Common Issues:

1. **npm install fails:**
   - Make sure you have Node.js installed
   - Try deleting `package-lock.json` and running `npm install` again

2. **App doesn't start:**
   - Check that you're in the correct directory
   - Make sure all files are in the right locations
   - Try `npm start` again

3. **Styles not loading:**
   - Make sure `styles.css` is in the `src` folder
   - Check that the import in `App.js` is correct

### Development Commands

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests (if any)

## Responsive Breakpoints

- **Desktop:** > 768px width
- **Mobile:** ≤ 768px width
- **Small Mobile:** ≤ 480px width

The app automatically adapts its layout based on screen size.

## License

This project is for educational/testing purposes.