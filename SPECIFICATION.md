# Skeuomorphic Todo List App - Detailed Specification

## 1. User Stories

### Task Management
- **US-1**: As a user, I can add a new task with a title and optional description
- **US-2**: As a user, I can edit an existing task's title and description
- **US-3**: As a user, I can delete a task with a satisfying crumpling animation
- **US-4**: As a user, I can mark a task as complete by checking a checkbox
- **US-5**: As a user, I can mark a completed task as incomplete
- **US-6**: As a user, I can set a due date for a task
- **US-7**: As a user, I can set a priority level (low, medium, high) for a task

### Organization
- **US-8**: As a user, I can reorder tasks via drag and drop
- **US-9**: As a user, I can see tasks organized in a notebook-style list

### Persistence
- **US-10**: As a user, my tasks persist between sessions (LocalStorage)
- **US-11**: As a user, I can use the app offline

---

## 2. UI Components

### Main Container
- **Desk Surface**: Wood-textured background with subtle grain
- **Notebook/Paper**: Cream-colored paper background with texture
- **Title Area**: "To-Do List" in handwriting-style font with subtle shadow

### Task Input Area
- **Add Task Button**: Pencil icon, animated to show writing motion when clicked
- **Input Form** (appears on click):
  - Title input field (looks like lined paper)
  - Description textarea (lined paper style)
  - Due date picker (styled as a calendar)
  - Priority selector (visual pills)
  - Add/Cancel buttons

### Task List
- **Task Cards**: Index card style with:
  - Paper texture background
  - Handwritten title
  - Description (if present)
  - Priority indicator (colored tab)
  - Due date badge
  - Checkbox (realistic checkmark style)
  - Edit/Delete buttons (pencil and trash icons)

### Visual Elements
- **Shadows**: Layered box-shadows for depth
- **Texture**: Subtle noise overlay for paper feel
- **Gradients**: Gentle lighting effects on cards

---

## 3. Interactions & Animations

### Adding a Task
- **Hover**: Button lifts slightly
- **Click**: Form slides in with paper-smooth animation
- **Submit**: Card appears with writing animation (text appears character by character)

### Completing a Task
- **Click Checkbox**: Checkmark draws itself with pencil animation
- **Card Response**: Card depresses slightly, then stamps "DONE" diagonally across
- **Visual Feedback**: Green glow, subtle stamp sound effect

### Deleting a Task
- **Click Delete**: Card crumples with physics-based animation
- **Animation**: Card compresses into center and fades out
- **Audio**: Paper crumpling sound effect

### Drag and Drop
- **Grab**: Card lifts with shadow expansion
- **Drag**: Card casts dynamic shadow, slight rotation
- **Drop**: Card settles with satisfying thump, physics-based settle

### Hover States
- All interactive elements lift slightly on hover
- Shadows deepen and spread
- Cursor changes appropriately

---

## 4. Design System

### Color Palette
- **Background (Desk)**: #8B7355 (warm wood brown)
- **Paper (Notebook)**: #F5F0E6 (cream)
- **Paper Lines**: #A8C8E8 (soft blue)
- **Task Card**: #FFF9F0 (warm white)
- **Card Shadow**: rgba(0, 0, 0, 0.15)
- **Text (Dark)**: #2C2416 (dark brown)
- **Text (Light)**: #6B5D4D (medium brown)
- **Priority High**: #E07A5F (terracotta)
- **Priority Medium**: #F2CC8F (warm yellow)
- **Priority Low**: #81B29A (sage green)
- **Complete**: #A8DADC (soft green)
- **Checkbox**: #3D405B (ink blue)

### Typography
- **Title Font**: 'Patrick Hand', 'Caveat', or system handwriting font
- **Body Font**: 'Lora', 'Merriweather', or serif for body text
- **Fallback**: Standard system fonts with handwriting fallbacks
- **Font Sizes**:
  - Title: 2rem
  - Task Title: 1.25rem
  - Task Description: 1rem
  - Meta text: 0.875rem

### Textures
- **Paper**: Subtle noise texture overlay
- **Wood**: Wood grain pattern in background
- **Card**: Slight gradient for subtle depth
- **Grain**: 1% noise overlay on all paper elements

### Shadows
- **Card Lift**: `0 4px 12px rgba(0,0,0,0.15)`
- **Card Pressed**: `0 1px 4px rgba(0,0,0,0.1)`
- **Deep Lift**: `0 8px 24px rgba(0,0,0,0.2)`
- **Notebook**: `0 2px 8px rgba(0,0,0,0.1)`

### Border Radius
- **Cards**: 2px (slightly rounded, like real cards)
- **Buttons**: 4px
- **Inputs**: 1px (sharp, like lined paper)

---

## 5. Technical Implementation Plan

### HTML Structure
```
index.html
├── <head>
│   ├── Fonts (Google Fonts: Patrick Hand, Lora)
│   ├── Styles link
│   └── Favicon
└── <body>
    ├── .desk-surface
    │   └── .notebook
    │       ├── .notebook-header
    │       │   └── h1.title
    │       ├── .task-form
    │       │   ├── Input fields
    │       │   └── Buttons
    │       └── .task-list
    │           └── .task-card (×n)
    └── <script> tags
```

### CSS Architecture
- **CSS Custom Properties**: All colors, shadows, timing values
- **Utility Classes**: For common patterns
- **Component Classes**: .card, .button, .checkbox, etc.
- **Animation Classes**: .crumple, .stamp, .write, etc.
- **Media Queries**: Mobile-first, responsive breakpoints

### JavaScript Modules
- **State Management**: Task array with CRUD operations
- **DOM Manipulation**: Render tasks, handle events
- **Storage**: LocalStorage read/write
- **Animations**: Physics-based crumple, stamp effects
- **Drag & Drop**: Touch and mouse support

### Data Structure
```javascript
{
  id: "uuid",
  title: "Task title",
  description: "Optional description",
  priority: "high" | "medium" | "low",
  dueDate: "YYYY-MM-DD" | null,
  completed: false,
  createdAt: timestamp,
  order: 0
}
```

### Animation Timing
- **Quick**: 150ms (hover, focus)
- **Medium**: 300ms (transitions)
- **Long**: 500ms (crumple, stamp)
- **Physics**: Custom bezier curves for natural feel

---

## 6. File Structure

```
/Users/milier/.openclaw/workspace/projects/todo-app-spec-kit/
├── index.html      # Main HTML structure
├── styles.css      # All CSS including animations
├── app.js          # Application logic
└── README.md       # Documentation
```

---

## 7. Quality Checklist

- [ ] All tasks can be added, edited, deleted
- [ ] Tasks persist in LocalStorage
- [ ] Works offline (no external requests after initial load)
- [ ] Mobile-responsive (stacked cards on small screens)
- [ ] Keyboard accessible (Tab navigation, Enter to submit)
- [ ] Checkbox animates with writing effect
- [ ] Delete has crumpling animation
- [ ] Cards lift and cast dynamic shadows on drag
- [ ] Smooth 60fps animations
- [ ] Paper texture visible throughout
- [ ] Handwriting fonts for titles
