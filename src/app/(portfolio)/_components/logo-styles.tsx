import Link from "next/link";

// Style 1: Classic with accent separator
export const LogoClassic = ({ title }: { title: string }) => {
    const parts = title.split(/(\*|•|–|—|\|)/);
    
    return (
        <Link href="/" className="group inline-flex items-baseline gap-2 transition-all hover:opacity-80">
            {parts.map((part, index) => {
                if (/^(\*|•|–|—|\|)$/.test(part.trim())) {
                    return (
                        <span key={index} className="text-accent opacity-60">
                            {part}
                        </span>
                    );
                }
                if (index === 0) {
                    return (
                        <span key={index} className="font-headline text-lg md:text-xl font-semibold tracking-tight">
                            {part.trim()}
                        </span>
                    );
                }
                return (
                    <span key={index} className="text-sm md:text-base font-light tracking-wide opacity-80">
                        {part.trim()}
                    </span>
                );
            })}
        </Link>
    );
};

// Style 2: Modern Minimal
export const LogoMinimal = ({ title }: { title: string }) => {
    const parts = title.split(/(\*|•|–|—|\|)/);
    
    return (
        <Link href="/" className="group transition-all hover:opacity-80">
            <div className="flex items-center gap-3">
                {parts.map((part, index) => {
                    if (/^(\*|•|–|—|\|)$/.test(part.trim())) {
                        return (
                            <div key={index} className="w-1 h-1 rounded-full bg-current opacity-40" />
                        );
                    }
                    if (index === 0) {
                        return (
                            <span key={index} className="text-base md:text-lg font-medium tracking-tight">
                                {part.trim()}
                            </span>
                        );
                    }
                    return (
                        <span key={index} className="text-sm md:text-base font-normal opacity-70">
                            {part.trim()}
                        </span>
                    );
                })}
            </div>
        </Link>
    );
};

// Style 3: Bold Statement
export const LogoBold = ({ title }: { title: string }) => {
    const parts = title.split(/(\*|•|–|—|\|)/);
    
    return (
        <Link href="/" className="group inline-block transition-all hover:scale-105">
            {parts.map((part, index) => {
                if (/^(\*|•|–|—|\|)$/.test(part.trim())) {
                    return (
                        <span key={index} className="mx-2 text-primary">
                            {part}
                        </span>
                    );
                }
                if (index === 0) {
                    return (
                        <span key={index} className="font-headline text-xl md:text-2xl font-bold uppercase tracking-wider">
                            {part.trim()}
                        </span>
                    );
                }
                return (
                    <span key={index} className="text-base md:text-lg font-light lowercase tracking-widest opacity-70">
                        {part.trim()}
                    </span>
                );
            })}
        </Link>
    );
};

// Style 4: Elegant Serif
export const LogoElegant = ({ title }: { title: string }) => {
    const parts = title.split(/(\*|•|–|—|\|)/);
    
    return (
        <Link href="/" className="group inline-flex items-baseline gap-3 transition-all">
            {parts.map((part, index) => {
                if (/^(\*|•|–|—|\|)$/.test(part.trim())) {
                    return (
                        <span key={index} className="font-serif text-accent/60 mx-1">
                            {part}
                        </span>
                    );
                }
                if (index === 0) {
                    return (
                        <span key={index} className="font-serif text-lg md:text-xl font-normal italic tracking-wide">
                            {part.trim()}
                        </span>
                    );
                }
                return (
                    <span key={index} className="font-sans text-sm md:text-base font-light tracking-[0.2em] uppercase opacity-60">
                        {part.trim()}
                    </span>
                );
            })}
        </Link>
    );
};

// Style 5: Gradient Modern
export const LogoGradient = ({ title }: { title: string }) => {
    const parts = title.split(/(\*|•|–|—|\|)/);
    
    return (
        <Link href="/" className="group inline-flex items-baseline gap-2 transition-all">
            {parts.map((part, index) => {
                if (/^(\*|•|–|—|\|)$/.test(part.trim())) {
                    return (
                        <span key={index} className="text-primary/40">
                            {part}
                        </span>
                    );
                }
                if (index === 0) {
                    return (
                        <span key={index} className="font-headline text-lg md:text-xl font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            {part.trim()}
                        </span>
                    );
                }
                return (
                    <span key={index} className="text-sm md:text-base font-normal tracking-wide opacity-80">
                        {part.trim()}
                    </span>
                );
            })}
        </Link>
    );
};

// Style 6: Monospace Tech
export const LogoTech = ({ title }: { title: string }) => {
    const parts = title.split(/(\*|•|–|—|\|)/);
    
    return (
        <Link href="/" className="group inline-flex items-baseline gap-2 font-mono transition-all">
            {parts.map((part, index) => {
                if (/^(\*|•|–|—|\|)$/.test(part.trim())) {
                    return (
                        <span key={index} className="text-green-500">
                            {'/'}
                        </span>
                    );
                }
                if (index === 0) {
                    return (
                        <span key={index} className="text-base md:text-lg font-bold">
                            {part.trim().toLowerCase()}
                        </span>
                    );
                }
                return (
                    <span key={index} className="text-sm md:text-base font-normal opacity-60">
                        {part.trim().toLowerCase()}
                    </span>
                );
            })}
        </Link>
    );
};