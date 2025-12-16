export function EventCard({ event }) {
    return (
        <div className="bg-components w-3xs rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-500">
            <img className="w-full h-48 object-cover rounded-lg" src={event.img} alt={event.title} />
            <div className="px-4 py-6">
                <p className="uppercase font-titles font-medium text-tiny px-2 py-1 border-solid bg-secondary rounded-lg inline-block overflow-hidden">
                    {event.theme.name}
                </p>
                <p className="font-light text-sm">
                    {event.date.toLocaleDateString()}
                </p>
                <h4 className="font-titles font-medium text-2xl">
                    {event.title}
                </h4>
            </div>
        </div>
    )
}