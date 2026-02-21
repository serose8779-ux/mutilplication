'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    type?: 'button' | 'submit';
}

export default function Button({
    children,
    onClick,
    className = '',
    variant = 'primary',
    type = 'button',
}: ButtonProps) {
    const baseStyles = 'px-6 py-3 rounded-3xl font-black transition-all duration-200 active:scale-95 shadow-lg flex items-center justify-center gap-2';

    const variants = {
        primary: 'bg-brand-primary text-white hover:bg-brand-primary/90 shadow-brand-primary/20',
        secondary: 'bg-brand-secondary text-white hover:bg-brand-secondary/90 shadow-brand-secondary/20',
        outline: 'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/10 bg-white shadow-brand-primary/10',
        ghost: 'text-brand-primary hover:bg-brand-primary/10',
    };

    return (
        <motion.button
            type={type}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </motion.button>
    );
}
