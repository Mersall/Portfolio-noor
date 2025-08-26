
'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const Logo = ({ title }: { title: string }) => {
    // Split title by common separators to style differently
    const parts = title.split(/(\*|•|–|—|\|)/);
    
    return (
        <Link href="/" className="group relative inline-flex items-baseline gap-1 md:gap-2 transition-all duration-300 hover:opacity-90">
            {parts.map((part, index) => {
                // Check if it's a separator
                if (/^(\*|•|–|—|\|)$/.test(part.trim())) {
                    return (
                        <span 
                            key={index} 
                            className="text-accent opacity-40 group-hover:opacity-60 transition-opacity duration-300 mx-1"
                        >
                            {part}
                        </span>
                    );
                }
                // First part (usually the name)
                if (index === 0) {
                    return (
                        <span 
                            key={index} 
                            className="font-headline text-lg md:text-xl lg:text-2xl font-bold tracking-tight 
                                     bg-gradient-to-r from-primary via-primary to-accent bg-clip-text 
                                     group-hover:text-transparent transition-all duration-500
                                     bg-[length:200%_100%] bg-left group-hover:bg-right"
                        >
                            {part.trim()}
                        </span>
                    );
                }
                // Last part (usually the role)
                return (
                    <span 
                        key={index} 
                        className="text-xs md:text-sm lg:text-base font-light tracking-[0.15em] 
                                 opacity-70 group-hover:opacity-100 transition-all duration-300
                                 uppercase"
                    >
                        {part.trim()}
                    </span>
                );
            })}
            {/* Subtle underline animation on hover */}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent 
                           group-hover:w-full transition-all duration-500 ease-out" />
        </Link>
    );
}

const navLinks = [
    { href: '/about', label: 'Profile' },
    { href: '/#featured-projects', label: 'Projects' },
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

const FullscreenMenu = ({ onClose, siteTitle }: { onClose: () => void, siteTitle: string }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeIn' } }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 p-4 md:p-8 flex flex-col"
        >
            <header className="flex items-center justify-between text-foreground">
                <Logo title={siteTitle} />
            </header>
            <div className="flex-grow flex flex-col justify-center items-center">
                <nav className="flex flex-col items-center gap-4">
                    {navLinks.map(link => <MenuLink key={link.href} {...link} onClick={onClose} />)}
                </nav>
            </div>
        </motion.div>
    );
}

export function Header({ siteTitle }: { siteTitle: string }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const { scrollYProgress } = useScroll();

    const multiProgress = useTransform(scrollYProgress, (pos) => pos * 5);
    const cycleProgress = useTransform(multiProgress, (pos) => pos % 1);
    const x = useTransform(cycleProgress, [0, 1], ["-100%", "0%"]);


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
                scrolled || menuOpen ? "bg-background/80 text-foreground backdrop-blur-sm" : "bg-transparent text-white"
            )}>
                <div className="container mx-auto flex items-center justify-between px-4 md:px-8">
                    <Logo title={siteTitle} />
                    <button onClick={toggleMenu} className="font-medium flex items-center gap-2">
                        {menuOpen ? 'Close' : 'Menu'}
                        <div className="relative w-4 h-4 rounded-full bg-white overflow-hidden">
                            <motion.div
                                className="absolute inset-0 bg-black"
                                style={{ x }}
                            />
                        </div>
                    </button>
                </div>
            </header>
            <AnimatePresence>
                {menuOpen && <FullscreenMenu onClose={() => setMenuOpen(false)} siteTitle={siteTitle} />}
            </AnimatePresence>
        </>
    );
}
