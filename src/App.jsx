import { useState } from "react";
import { EventCard } from "./components/EventCard";
import { FormEvent } from "./components/FormEvent";
import { Theme } from "./components/Theme";

function App() {
  const themes = [
    {
      id: 1,
      name: "front-end",
    },
    {
      id: 2,
      name: "back-end",
    },
    {
      id: 3,
      name: "devops",
    },
    {
      id: 4,
      name: "inteligência artificial",
    },
    {
      id: 5,
      name: "data science",
    },
    {
      id: 6,
      name: "cloud",
    },
  ];

  const [events, setEvents] = useState([
    {
      img: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
      theme: themes[0],
      date: new Date(),
      title: "Mulheres no Front",
    },
  ]);

  function addEvent(event) {
    //console.log("Novo evento adicionado: ", events)
    setEvents([...events, event]);
  }

  return (
    <main className="bg-background flex flex-col items-center justify-center gap-14 font-display text-white">
      <header className="w-full h-16 flex items-center justify-center px-10">
        <img src="/Logo.png" alt="TecBoard" className="h-8" />
      </header>

      <FormEvent themes={themes} onSubmit={addEvent} />

      <section className="w-5xl max-w-11/12 m-auto">
        {themes.map((theme) => {
          const eventsByTheme = events.filter(
            (event) => event.theme.id === theme.id
          )

          if (eventsByTheme.length === 0) {
            return null
          }

          return (
            <div className="mb-16" key={theme.id}>
              <Theme theme={theme} />

              <div className="flex gap-6 flex-wrap">
                {eventsByTheme.map((event, index) => (
                  <EventCard event={event} key={index} />
                ))}
              </div>
            </div>
          )
        })}
      </section>
    </main>
  );
}

export default App;
