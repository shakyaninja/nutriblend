interface ArrowIconProps {
    className?: string
}

export function ArrowIcon({ className = 'h-4 w-4' }: ArrowIconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h13" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    )
}