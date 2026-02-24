/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                dota: {
                    dark: "#121212",
                    card: "rgba(30, 30, 35, 0.6)",
                    red: "#FF3C3C",
                    crimson: "#8B0000",
                    purple: "#700070",
                    charcoal: "#1F1F1F",
                    glass: "rgba(255, 255, 255, 0.1)",
                },
            },
            fontFamily: {
                dota: ["Adler", "sans-serif"], // Keeping dota font for headers if needed, but Exo 2 is main
                sans: ["'Exo 2'", "sans-serif"],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.8s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(50px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                }
            }
        },
    },
    plugins: [],
}
