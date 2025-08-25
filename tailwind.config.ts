import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['var(--font-inter)', 'sans-serif'],
        headline: ['var(--font-headline)', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        "blob-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "blob-shape-1": {
            "0%, 100%": {
                "border-radius": "42% 58% 70% 30% / 45% 45% 55% 55%",
                transform: "translate(0px, 0px) rotate(0deg) scale(1)",
            },
            "34%": {
                "border-radius": "70% 30% 46% 54% / 30% 29% 71% 70%",
                transform: "translate(50px, 100px) rotate(720deg) scale(1.1)",
            },
            "50%": {
                "border-radius": "40% 60% 60% 40% / 70% 50% 50% 30%",
                transform: "translate(-100px, -20px) rotate(0deg) scale(1)",
            },
            "67%": {
                "border-radius": "50% 50% 34% 66% / 56% 68% 32% 44%",
                transform: "translate(-50px, 50px) rotate(360deg) scale(1)",
            },
        },
        "blob-shape-2": {
            "0%, 100%": {
                "border-radius": "42% 58% 70% 30% / 45% 45% 55% 55%",
                transform: "translate(0px, 0px) rotate(0deg) scale(1.2)",
            },
            "38%": {
                "border-radius": "30% 70% 70% 30% / 50% 50% 50% 50%",
                transform: "translate(100px, 50px) rotate(720deg) scale(1)",
            },
            "50%": {
                "border-radius": "60% 40% 30% 70% / 40% 60% 40% 60%",
                transform: "translate(-50px, -80px) rotate(0deg) scale(0.9)",
            },
            "71%": {
                "border-radius": "57% 43% 43% 57% / 43% 57% 57% 43%",
                transform: "translate(50px, 100px) rotate(360deg) scale(1.2)",
            },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'blob-spin': 'blob-spin 15s linear infinite',
        'blob-shape-1': 'blob-shape-1 12s ease-in-out infinite',
        'blob-shape-2': 'blob-shape-2 18s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
