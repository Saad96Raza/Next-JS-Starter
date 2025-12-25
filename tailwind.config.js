/** @type {import('tailwindcss').Config} */
/**
 * fluid function
 */
import { Fluid } from './app/extra/math.ts'

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // Include if using src directory
  ],
  theme: {
    container: {
      center: true,
      screens: {
        DEFAULT: '100%', 
        xl: '1440px',    
      },
    },
    extend: {
      fontSize: {        
        xxl: [Fluid(4, 100)], 
        xl: [], 
        lg: [], 
        md: [], 
        sm: [], 
        body: [], 
        input: [], 
        highlight: [], 
      },      
    },
  },
  plugins: [
  ],
  corePlugins: {
    preflight: true, /** Ensure it's enabled */
  },
}