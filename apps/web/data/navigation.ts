export const navLinks = [
    { href: "/", label: "Home", hint: "Start here" },
    { href: "/projects", label: "Projects", hint: "Courtsite and TracePace" },
    { href: "/athlete", label: "Athlete", hint: "Running and lifting" },
    { href: "/blog", label: "Blog", hint: "Essays on work and training" },
    { href: "/about", label: "About", hint: "What I'm up to now" },
    { href: "/resume", label: "Resume", hint: "One page or full CV" },
    { href: "/contact", label: "Contact", hint: "Say hello" },
] as const;

/** True for the link's own page and the pages below it. */
export const isActiveLink = (href: string, pathname: string): boolean =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
