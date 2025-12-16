import { Dropdown } from "../Dropdown";
import { Label } from "../Label";

export function DropdownList({ children, id, ...props }) {
  return (
    <div className="flex flex-col">
      <Label htmlFor={id} className="text-sm">
        {children}
      </Label>
      <Dropdown id={id} {...props} />
    </div>
  );
}
