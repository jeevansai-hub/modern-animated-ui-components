# ⚡ Premium Terminal Hero / Loader

A high-performance, demo-friendly terminal animation component for React. Perfect for developer portfolios, landing pages, and interactive "initialization" sequences.

![Preview](https://via.placeholder.com/800x450?text=Terminal+Hero+Preview)

## ✨ Features

- 🎹 **Realistic Typing Physics:** Human-like jitter and variable speeds.
- 🧊 **Premium Glassmorphism:** Deep blur and layered shadows for a high-end feel.
- 🎨 **Fully Customizable:** Themeable accent colors and content via props.
- ⚡ **Zero-Config:** Ready to use out of the box with beautiful defaults.
- 📱 **Responsive:** Automatically scales for mobile devices.

## 🚀 Quick Start

### Installation

```bash
# Copy components folder to your project or
npm install @yourname/terminal-hero
```

### Usage

```tsx
import { TerminalHero } from './components/TerminalHero';

const App = () => {
  return (
    <TerminalHero 
      name="CREATIVE DEV" 
      role="Interactive Designer"
      accentColor="#64ffda"
      onComplete={() => console.log("Animation Finished!")}
    />
  );
};
```

## ⚙️ Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` | `"YOUR NAME"` | The large revealed text at the end. |
| `role` | `string` | `"Software Engineer"` | Subtitle text below the name. |
| `command` | `string` | `"npx create-awesome-project@latest"` | The command to be typed in the terminal. |
| `skills` | `Array` | `[...]` | List of `{ icon, name }` items for badges. |
| `accentColor` | `string` | `"#64ffda"` | Primary theme color. |
| `title` | `string` | `"Terminal — 80x24"` | Window title bar text. |
| `speedMultiplier` | `number` | `1` | Increase/decrease animation speed. |

## 🕹️ Customization Example

```tsx
<TerminalHero 
  accentColor="#ff6b9d" // Cyberpunk Pink
  accentColor2="#7c6aff" // Deep Purple
  command="sudo apt-get install magic-ui"
  skills={[
    { icon: '🎨', name: 'Design' },
    { icon: '🚀', name: 'Performance' }
  ]}
/>
```

## 📄 License
MIT © [YourName](https://github.com/yourname)
