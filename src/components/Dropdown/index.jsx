export function Dropdown({ items, ...props }) {
    function capitalizeWords(string) {
        const words = string.split(' ');
        const capitalizedWords = words.map(word => {
          if (!word) return word;
          return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        });
        return capitalizedWords.join(' ');
      }
      

    return (
        <select 
            className="mt-2 block rounded-lg outline-1 outline-secondary text-sm border-solid px-4 py-2 cursor-pointer shadow-sm hover:shadow-md transition-shadow duration-300" 
            defaultValue=""
            {...props} 
        >
            <option  value="" disabled>
                --escolha uma opção--
            </option>
            {
                items.map(item => (
                    <option key={item.id} value={item.id}>
                        {capitalizeWords(item.name)}
                    </option>
                ))
            }
        </select>
    )
}