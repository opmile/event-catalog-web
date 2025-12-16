import { FormTitle } from "../FormTitle";
import { FormField } from "../FormField";
import { DropdownList } from "../DropdownList";
import { Button } from "../Button";

export function FormEvent({ themes, onSubmit }) {
  
  function handleFormSubmission(formData) {
    const event = {
      img: formData.get("image-url"),
      theme: themes.find((item) => (
        item.id == formData.get("theme")
      )),
      date: new Date(formData.get("date")),
      title: formData.get("title")
    }
    onSubmit(event)
  }
  
  return (
    <form 
      className="w-2/5 bg-components py-8 px-7 rounded-lg flex flex-col gap-8 shadow-sm hover:shadow-md transition-shadow duration-300"
      action={handleFormSubmission}
      >
      <FormTitle>Preencha para criar um evento:</FormTitle>

      <div className="flex flex-col gap-4">
        <FormField
          id="event-title"
          name="title"
          type="text"
          placeholder="summer eletro hits"
        >
          Qual evento deseja cadastrar?
        </FormField>

        <FormField
          id="event-image-url"
          name="image-url"
          type="text"
          placeholder="https://..."
        >
          Imagem URL do evento
        </FormField>

        <FormField
          id="event-date"
          name="date"
          type="date"
          placeholder="xx/xx/xxxx"
        >
          Data do evento
        </FormField>

        <DropdownList id="event-theme" name="theme" items={themes}>
          Tema do evento
        </DropdownList>
      </div>

      <Button type="submit" className="self-center">
        Criar evento
      </Button>
    </form>
  );
}
