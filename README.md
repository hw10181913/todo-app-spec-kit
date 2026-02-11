# 📝 Skeuomorphic Todo List

A beautifully designed todo list application with realistic, tactile UI elements that mimic physical paper, cards, and sticky notes.

![Todo App Preview](data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'%3E%3Crect fill='%238B7355' width='600' height='400'/%3E%3Crect fill='%23F5F0E6' x='50' y='30' width='500' height='340' rx='4'/%3E%3Ctext fill='%232C2416' x='300' y='70' font-family='Caveat' font-size='32' text-anchor='middle'%3E📝 待办事项%3C/text%3E%3Crect fill='%23FFF9F0' x='70' y='90' width='460' height='50' rx='2'/%3E%3Ctext fill='%236B5D4D' x='85' y='120' font-family='Caveat' font-size='18'%3E添加新任务...%3C/text%3E%3Crect fill='%23FFF9F0' x='70' y='155' width='460' height='70' rx='2'/%3E%3Crect fill='%23E07A5F' x='75' y='165' width='8' height='50' rx='1'/%3E%3Ctext fill='%232C2416' x='95' y='190' font-family='Caveat' font-size='16'%3E完成设计文档%3C/text%3E%3Crect fill='%23FFF9F0' x='70' y='240' width='460' height='70' rx='2'/%3E%3Crect fill='%2381B29A' x='75' y='250' width='8' height='50' rx='1'/%3E%3Ctext fill='%232C2416' x='95' y='275' font-family='Caveat' font-size='16'%3E测试应用功能%3C/text%3E%3C/svg%3E)

## ✨ Features

### Task Management
- ✅ Add tasks with title and optional description
- ✏️ Edit existing tasks inline
- 🗑️ Delete tasks with satisfying crumpling animation
- ☑️ Mark tasks as complete/incomplete
- 📅 Set due dates with visual indicators
- 🏷️ Priority levels (High, Medium, Low)

### Skeuomorphic Design
- 📋 Tasks look like real index cards
- 📓 Lists resemble a notebook with spiral binding
- ✍️ Checkboxes with pencil-style checkmark animation
- 📐 Lined paper background for writing areas
- 🎨 Warm, natural colors (cream, tan, soft whites)
- ✍️ Handwriting-style fonts (Caveat)
- 📄 Subtle paper textures and grain
- 💡 Realistic shadows for depth
- 🌙 Gentle lighting effects on cards

### Tactile Interactions
- ✏️ Adding a task feels like writing on paper
- ✨ Completing a task has satisfying visual feedback with "DONE" stamp
- 📦 Deleting feels like crumpling paper with physics animation
- 🔄 Drag and drop for reordering tasks
- 📱 Smooth, physical-feeling animations
- 🖱️ Cards lift and cast dynamic shadows when dragged

### Technical Features
- 💾 LocalStorage for data persistence
- 🌐 Works completely offline
- 📱 Mobile-responsive design
- ⌨️ Full keyboard accessibility
- 🎨 Pure HTML/CSS/JavaScript (no frameworks)
- 🚀 No external dependencies (except fonts)

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Installation

1. Clone or download this project:
```bash
git clone <repository-url>
cd todo-app-spec-kit
```

2. Open `index.html` in your browser:
```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

Or simply double-click `index.html` in your file explorer.

## 🎯 Usage Guide

### Adding Tasks
1. Click "添加新任务" button (pencil icon)
2. Enter task title (required)
3. Optionally add a description
4. Set a due date
5. Choose priority level
6. Click "添加到清单" to save

### Completing Tasks
- Click the checkbox to mark complete
- Watch the satisfying checkmark draw itself
- See the "已完成" stamp appear

### Editing Tasks
- Hover over a task card
- Click the ✏️ pencil icon
- Edit title, description, or due date
- Click "保存" to confirm or "取消" to cancel

### Deleting Tasks
- Hover over a task card
- Click the 🗑️ trash icon
- Watch the satisfying crumpling animation
- Task is permanently removed

### Reordering Tasks
- Drag and drop cards to reorder
- Cards lift with dynamic shadows
- Smooth physics-based animations

### Keyboard Shortcuts
- `Enter` - Submit form / Save edits
- `Escape` - Cancel form / Close edit mode
- `Tab` - Navigate between elements

## 🎨 Design System

### Color Palette
| Element | Color | Hex |
|---------|-------|-----|
| Desk Background | Warm Wood Brown | `#8B7355` |
| Paper | Cream | `#F5F0E6` |
| Lines | Soft Blue | `#A8C8E8` |
| Card Background | Warm White | `#FFF9F0` |
| High Priority | Terracotta | `#E07A5F` |
| Medium Priority | Warm Yellow | `#F2CC8F` |
| Low Priority | Sage Green | `#81B29A` |
| Complete | Soft Green | `#A8DADC` |
| Ink | Deep Blue | `#3D405B` |

### Typography
- **Titles**: Caveat (handwriting style)
- **Body**: Lora (serif for readability)
- **Fallback**: System fonts with handwriting alternatives

### Animations
- **Hover**: 150ms ease-out
- **Transitions**: 300ms cubic-bezier
- **Stamp/Crumple**: 500-600ms physics-based
- **Checkmark**: 400ms pencil draw effect

## 🏗️ Architecture

```
todo-app-spec-kit/
├── index.html      # Semantic HTML structure
├── styles.css      # All styling + animations
├── app.js          # Application logic
├── SPECIFICATION.md # Detailed design specs
├── CLAUDE.md       # AI context
└── README.md       # Documentation
```

### Technical Highlights
- **State Management**: Simple object-based state with LocalStorage sync
- **Event Delegation**: Efficient event handling
- **Touch Support**: Full mobile drag-and-drop
- **Accessibility**: Keyboard navigation, ARIA labels, reduced motion support
- **Progressive Enhancement**: Core features work without JavaScript

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 80+ | ✅ Full Support |
| Firefox | 75+ | ✅ Full Support |
| Safari | 13+ | ✅ Full Support |
| Edge | 80+ | ✅ Full Support |
| iOS Safari | 13+ | ✅ Full Support |
| Chrome Mobile | 80+ | ✅ Full Support |

## 🤝 Contributing

This project follows the Spec-Driven Development workflow:

1. Read `CLAUDE.md` for project overview
2. Review `.specify/memory/constitution.md` for design principles
3. Update `SPECIFICATION.md` for requirements changes
4. Implement changes following the spec
5. Test for tactile feel and smooth animations

## 📄 License

MIT License - Feel free to use and modify!

## 🙏 Acknowledgments

- **Caveat** font by Open Mexican (Google Fonts)
- **Lora** font by Cyreal (Google Fonts)
- Design inspiration from classic paper stationery

---

Made with ❤️ using Spec-Driven Development
