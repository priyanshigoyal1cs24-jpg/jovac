function ThemeButton({ darkMode, toggleTheme }) {
  return (
    <button onClick={toggleTheme}>
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

export default ThemeButton;