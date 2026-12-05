interface RegisteredTextProps {
    children: string
}

export function RegisteredText({ children }: RegisteredTextProps) {
    return children.split('®').map((part, index, parts) => (
        <span key={`${part}-${index}`}>
            {part}
            {index < parts.length - 1 && <sup className="align-super text-[0.6em] leading-none">®</sup>}
        </span>
    ))
}