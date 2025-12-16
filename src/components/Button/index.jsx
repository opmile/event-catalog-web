export function Button({ children, className = "", ...props }) { 
    return (
        <button
            className={`
                w-32 h-9 rounded-lg bg-primary text-components font-medium
                cursor-pointer shadow-sm hover:shadow-lg
                transition-shadow duration-500
                ${className}
            `}
            {...props}
    >
            {children}
        </button>
    )
}