export interface FormateTheme {
  colors: {
    primary: string;
    success: string;
    danger: string;
    dangerBg: string;
    text: string;
    textSecondary: string;
    textHeading: string;
    textPlaceholder: string;
    textInverse: string;
    border: string;
    borderLight: string;
    background: string;
    overlay: string;
    selectedBg: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  borderRadius: {
    sm: number;
    lg: number;
  };
  fontSize: {
    sm: number;
    md: number;
    lg: number;
  };
}

export const defaultTheme: FormateTheme = {
  colors: {
    primary: '#007bff',
    success: '#28a745',
    danger: 'red',
    dangerBg: '#ffebee',
    text: '#333333',
    textSecondary: '#666666',
    textHeading: '#111111',
    textPlaceholder: '#999999',
    textInverse: '#ffffff',
    border: '#cccccc',
    borderLight: '#eeeeee',
    background: '#ffffff',
    overlay: 'rgba(0, 0, 0, 0.4)',
    selectedBg: '#e6f0ff',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
  },
  borderRadius: {
    sm: 4,
    lg: 12,
  },
  fontSize: {
    sm: 14,
    md: 16,
    lg: 20,
  },
};

function isObject(item: unknown): item is Record<string, unknown> {
  return item !== null && typeof item === 'object' && !Array.isArray(item);
}

export function mergeTheme(
  target: FormateTheme,
  source: Partial<FormateTheme>
): FormateTheme {
  const output = { ...target } as Record<string, unknown>;

  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      const sourceVal = source[key as keyof FormateTheme];
      const targetVal = target[key as keyof FormateTheme];
      if (
        isObject(sourceVal) &&
        isObject(targetVal)
      ) {
        output[key] = { ...targetVal, ...sourceVal };
      } else if (sourceVal !== undefined) {
        output[key] = sourceVal;
      }
    }
  }

  return output as unknown as FormateTheme;
}
