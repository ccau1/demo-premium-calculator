import React from 'react';
import { useTheme, AVAILABLE_THEMES, Text } from '@demo/fe-shared-ui';
import './Header.css';

const Header: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <header className="app-header">
      <Text variant="heading" style={{ fontSize: '20px' }}>
        Web App
      </Text>
      <select
        className="app-header__select"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
      >
        {AVAILABLE_THEMES.map((t) => (
          <option key={t} value={t}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </option>
        ))}
      </select>
    </header>
  );
};

export default Header;
