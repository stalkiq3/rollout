
import type { Config } from "tailwindcss";

export default {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
  	extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Inter', 'sans-serif'], // Can be a more distinct font if desired
      },
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
        // New colors from image theme
        'top-bar': {
          DEFAULT: 'hsl(var(--top-bar-bg))',
          border: 'hsl(var(--top-bar-border))',
        },
        'nav-block': {
          DEFAULT: 'hsl(var(--nav-block-bg))',
          text: 'hsl(var(--nav-block-text))',
          border: 'hsl(var(--nav-block-border))',
          shadow: 'var(--nav-block-shadow)', // direct variable usage
        },
        'left-panel': 'hsl(var(--left-panel-bg))',
        'widget': {
          DEFAULT: 'hsl(var(--widget-bg))',
          border: 'hsl(var(--widget-border))',
        },
        'floor': {
          DEFAULT: 'hsl(var(--floor-bg))',
          dot: 'hsl(var(--floor-dot-color))',
        }
  		},
  		borderRadius: {
  			lg: 'var(--radius)', // 0.3rem from globals.css
  			md: 'calc(var(--radius) - 1px)', // smaller radius
  			sm: 'calc(var(--radius) - 2px)', // even smaller
        none: '0px', // For sharp edges
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		},
      boxShadow: {
        'inner-lg': 'inset 0 4px 12px 0 rgba(0, 0, 0, 0.25)',
        '3d-block': '5px 5px 0px 0px hsl(var(--nav-block-shadow))', // Example for block shadow
      }
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
