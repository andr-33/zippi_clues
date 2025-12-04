/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#1C7DD9',
                white: '#FBFCF8',
                black: '#050605',
            },
            fontFamily: {
                sans: ['Ubuntu', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
