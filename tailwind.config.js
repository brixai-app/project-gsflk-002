export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: '#F3F4F6',
          surface: '#FFFFFF',
          'surface-hover': '#F8FAFC',
          border: '#E5E7EB',
          primary: '#111827',
          muted: '#6B7280',
          accent: '#1E3A8A',
          'accent-hover': '#1D4ED8',
          'accent-text': '#ffffff',
        },
        bg: '#F3F4F6',
        surface: '#FFFFFF',
        'surface-hover': '#F8FAFC',
        accent: '#1E3A8A',
        'accent-hover': '#1D4ED8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'sans-serif'],
      },
      borderRadius: {
        theme: '14px',
      },
    },
  },
  plugins: [],
};