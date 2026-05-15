import React, { createContext, useContext, ReactNode } from 'react';
import { FormateTheme, defaultTheme, mergeTheme } from './theme';

interface FormateThemeContextValue {
  theme: FormateTheme;
}

const FormateThemeContext = createContext<FormateThemeContextValue>({
  theme: defaultTheme,
});

export interface FormateThemeProviderProps {
  children: ReactNode;
  theme?: Partial<FormateTheme>;
}

export const FormateThemeProvider: React.FC<FormateThemeProviderProps> = ({
  children,
  theme: partialTheme,
}) => {
  const theme = partialTheme ? mergeTheme(defaultTheme, partialTheme) : defaultTheme;

  return (
    <FormateThemeContext.Provider value={{ theme }}>
      {children}
    </FormateThemeContext.Provider>
  );
};

export function useFormateTheme(): FormateTheme {
  const context = useContext(FormateThemeContext);
  return context.theme;
}
