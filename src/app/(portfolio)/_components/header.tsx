'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const Logo = () => (
    <Link href="/" className="font-medium">
        James Finch * Digital Product Design
    </Link>
)

const navLinks = [
    { href: '/about', label: 'Profile' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
];

const MenuLink = ({ href, label, onClick }: { href: string, label: string, onClick: () => void }) => {
    return (
        <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1, transition: { delay: 0.3, ease: 'easeOut' } }}
            className="overflow-hidden"
        >
            <Link href={href} onClick={onClick} className="text-6xl md:text-8xl font-serif hover-underline-animation">
                {label}
            </Link>
        </motion.div>
    );
};

const FullscreenMenu = ({ onClose }: { onClose: () => void }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeIn' } }}
            className="fixed inset-0 bg-background z-40 p-4 md:p-8 flex flex-col"
        >
            <header className="flex items-center justify-between text-foreground">
                <Logo />
                <button onClick={onClose} className="font-medium hover-underline-animation">
                    Close
                </button>
            </header>
            <div className="flex-grow flex flex-col justify-center">
                <nav className="flex flex-col items-start gap-4">
                    {navLinks.map(link => <MenuLink key={link.href} {...link} onClick={onClose} />)}
                </nav>
            </div>
        </motion.div>
    );
}

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const { scrollYProgress } = useScroll();

    // Multiply progress by 5 to make it loop 5 times
    const multiProgress = useTransform(scrollYProgress, (pos) => pos * 5);
    // Get the fractional part of the progress to create a repeating 0-1 cycle
    const cycleProgress = useTransform(multiProgress, (pos) => pos % 1);
    // Map the cycling progress to the x-position of the fill
    const x = useTransform(cycleProgress, [0, 1], ['-100%', '0%']);


    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);


    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [menuOpen]);

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);


    const toggleMenu = () => setMenuOpen(prev => !prev);

    return (
        <>
            <header className={cn(
                "sticky top-0 z-50 py-6 transition-colors duration-300",
                scrolled ? "bg-background/80 text-foreground backdrop-blur-sm" : "mix-blend-difference text-white"
            )}>
                <div className="container mx-auto flex items-center justify-between px-4 md:px-8">
                    <Logo />
                    <button onClick={toggleMenu} className="font-medium flex items-center gap-2">
                        Menu
                        <div className="relative w-3 h-3 rounded-full bg-white overflow-hidden">
                            <motion.div
                                className="absolute inset-0 bg-black"
                                style={{ x }}
                            />
                        </div>
                    </button>
                </div>
            </header>
            <AnimatePresence>
                {menuOpen && <FullscreenMenu onClose={() => setMenuOpen(false)} />}
            </AnimatePresence>
        </>
    );
}
