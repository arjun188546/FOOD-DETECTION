export const theme = {
    colors: {
        primary: '#FFD60A', // Bright yellow from reference
        primaryDark: '#FFA500', // Orange accent
        secondary: '#FFA500', // Orange accent
        background: '#000000', // Pure black
        backgroundLight: '#1C1C1E', // Dark gray for subtle elevation
        surface: '#1C1C1E', // Dark gray for cards
        text: '#FFFFFF', // White for high contrast
        textSecondary: '#A0A0A0', // Light gray for secondary text
        success: '#4CAF50',
        error: '#FF5252',
        warning: '#FFD60A', // Yellow for warnings
        border: '#3A3A3A', // Subtle dark border
        overlay: 'rgba(0, 0, 0, 0.8)',
    },
    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 48,
    },
    borderRadius: {
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        full: 9999,
    },
    typography: {
        h1: {
            fontSize: 40, // Larger, bolder headers
            fontWeight: '800' as const,
        },
        h2: {
            fontSize: 32,
            fontWeight: '700' as const,
        },
        h3: {
            fontSize: 24,
            fontWeight: '700' as const,
        },
        body: {
            fontSize: 16,
            fontWeight: '400' as const,
        },
        bodyLarge: {
            fontSize: 18,
            fontWeight: '500' as const,
        },
        caption: {
            fontSize: 14,
            fontWeight: '500' as const,
        },
        small: {
            fontSize: 12,
            fontWeight: '400' as const,
        },
    },
};
