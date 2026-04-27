export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        canvas: '#F7F5F0',
        charcoal: '#1C1C1E',
        ink: '#2D2D30',
        mist: '#E8E4DC',
        sage: '#7A9E8E',
        clay: '#C4856A',
        slate: '#8B9BAD',
        cream: '#FAF8F3',
      },
    }
  },
  plugins: []
}
