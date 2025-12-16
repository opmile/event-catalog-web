import { Input } from "../Input";
import { Label } from "../Label";

export function FormField({ children, id, ...props }) {
    return (
        <div className="flex flex-col">
            <Label htmlFor={id} className="text-sm">
                {children}
            </Label>
            <Input id={id} {...props}/>
        </div>
    )
}