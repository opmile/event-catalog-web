export function Input({ ...props }) {
    return (
        <input 
            className="mt-2 block rounded-lg outline-1 outline-secondary placeholder-secondary text-sm border-solid px-4 py-2 shadow-sm hover:shadow-md transition-shadow duration-300" 
            {...props} 
        />
    )
}