import { useState } from "react";
import { Palette } from "lucide-react";

const ThemeToggle = () => {
  const [currentTheme, setCurrentTheme] = useState('blue');
  const [isOpen, setIsOpen] = useState(false);

  const themes = [
    { name: 'red', color: 'bg-red-500', label: 'Red Theme' },
    { name: 'green', color: 'bg-green-500', label: 'Green Theme' },
    { name: 'blue', color: 'bg-blue-500', label: 'Blue Theme' },
    { name: 'purple', color: 'bg-purple-500', label: 'Purple Theme' },
  ];

  const changeTheme = (themeName) => {
    // Remove all theme classes
    document.documentElement.classList.remove('theme-red', 'theme-green', 'theme-blue', 'theme-purple');
    
    // Add the selected theme class
    if (themeName !== 'blue') { // blue is default
      document.documentElement.classList.add(`theme-${themeName}`);
    }
    
    setCurrentTheme(themeName);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-10 h-10 bg-surface/50 hover:bg-primary/20 rounded-lg transition-colors duration-300 border border-border hover:border-primary/30"
        aria-label="Change Theme"
      >
        <Palette className="w-5 h-5 text-foreground-muted hover:text-primary" />
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 mb-2 bg-surface/95 backdrop-blur-xl border border-border rounded-xl p-3 shadow-glass animate-scale-in">
          <div className="text-xs font-medium text-foreground-muted mb-3 text-center">
            Choose Theme
          </div>
          <div className="flex flex-col items-center space-y-2">
            {themes.map((theme) => (
              <button
                key={theme.name}
                onClick={() => changeTheme(theme.name)}
                className={`w-7 h-7 rounded-full ${theme.color} border-2 border-white shadow hover:scale-110 transition-transform duration-300 ${
                  currentTheme === theme.name ? 'ring-2 ring-foreground ring-offset-2 ring-offset-surface' : ''
                }`}
                aria-label={theme.label}
                title={theme.label}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;