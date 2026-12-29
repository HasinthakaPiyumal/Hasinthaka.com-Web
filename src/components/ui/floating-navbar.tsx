import React from "react";
import { cn } from "@/lib/utils";

/** Shown/hidden through `data-nav` on the page shell, see globals.css */
export const FloatingNav = ({
    navItems,
    className,
}: {
    navItems: {
        name: string;
        link: string;
        icon?: React.ReactNode;
    }[];
    className?: string;
}) => {
    return (
        <nav
            aria-label="Main"
            className={cn(
                "floating-nav flex max-w-fit  fixed top-10 inset-x-0 mx-auto border border-transparent dark:border-white/[0.2] rounded-full bg-gradient-to-tr from-[#141F5E]/30 to-[#000427]/30 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] pr-2 pl-8 py-2  items-center justify-center space-x-4",
                className
            )}
        >
            {navItems.map((navItem) => (
                <a
                    key={navItem.link}
                    href={navItem.link}
                    aria-label={navItem.name}
                    className="relative dark:text-neutral-50 items-center flex text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500"
                >
                    <span className="block sm:hidden">{navItem.icon}</span>
                    <span className="hidden sm:block text-sm pl-1">{navItem.name}</span>
                </a>
            ))}
            <a href="#contact" className="border text-sm font-medium relative border-neutral-200 dark:border-white/[0.2] text-black dark:text-white px-4 py-2 rounded-full">
                <span>Contact</span>
                <span className="absolute inset-x-0 w-1/2 mx-auto -bottom-px bg-gradient-to-r from-transparent via-blue-500 to-transparent  h-px" />
            </a>
        </nav>
    );
};
