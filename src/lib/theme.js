export const SITE_NAME = "Roti Mane";

export const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

export const theme = {
    colors: {
        primary: {
            light: "#fb923c", // Orange 400
            main: "#f97316",  // Orange 500
            dark: "#ea580c",  // Orange 600
        },
        secondary: {
            main: "#7c2d12",  // Brown 900 (Roti crust)
        },
        neutral: {
            white: "#ffffff",
            black: "#0a0a0a",
            lightGray: "#f4f4f5",
            darkGray: "#27272a",
        }
    },
    screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
    },
    typography: {
        fontBody: "var(--font-inter)",
        fontHeading: "var(--font-outfit)",
    }
};

export const SITE_CONFIG = {
    name: "Roti Mane",
    tagline: "Authentic Taste, Traditional Heart",
    contact: {
        phone: "+91 98765 43210",
        email: "hello@rotimane.com",
        address: "123 Traditional Lane, Heritage City",
    }
};
