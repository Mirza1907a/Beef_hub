// /** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        // primaryColor:'#000000',
        // secondaryColor:'#2ecc71',
        // backgroundColor:'#14532d',
        // headingColor:'#39ff14',
        // paragraphColor:'#fff',
        // mutedColor:'#1c1c1c'

        primaryColor: '#000000',        // Pure Black
        secondaryColor: '#FF7F11',     // Vibrant Orange
        backgroundColor: '#331A00',    // Dark Brownish Black
        headingColor: '#FFA500',       // Bright Orange
        paragraphColor: '#FFFFFF',     // Pure White
        mutedColor: '#4D3A28',         // Muted Brownish Gray
      },
      fontFamily: {
        'mainFontFamily': ['Angel'],
        'headingFont': ['serif'],
        'paragraphFont': ['sans-serif'],
      },
    },
  },
  plugins: [
  ],
}

