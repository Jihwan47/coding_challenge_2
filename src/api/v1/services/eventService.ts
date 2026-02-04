export interface EventData {
    id: number,
    name: string,
    date: string,
    capacity: number,
    registrationCount: number
};

export interface EventPopularty extends EventData{
    popularityScore: number,
    popularityTier: string
}

export const events: EventData[] = [
    {id: 1, name:"Tech Conference 2025", date: String(new Date()), capacity: 200, registrationCount: 185},
    {id: 2, name:"Startup Pitch Night", date: String(new Date()), capacity: 50, registrationCount: 12},
    {id: 3, name:"Web Dev Workshop", date: String(new Date()), capacity: 30, registrationCount: 30}
]

//export function create
export const createEvent = (id: number, name: string, date: string, capacity: number, registrationCount: number): EventData => {

    return { id: id, name: name, date: date, capacity: capacity, registrationCount: registrationCount};

};

//export function read
export const readEvent = (): EventData[] =>{

    return events;
};

export const  readEventById = (id: number): EventData | undefined {
    const event = events[id];
    return event;
};


//export function update

//export function delete
export const deleteEvent = (id: number): string =>{

    const index: number = events.findIndex(event => event.id === id);

    if(index === -1){
        return "Event not found";
    };

    // delete 1 event in position of index
    events.splice(index, 1);

    return "Item deleted";
};

//track how many spots remain for each event 
// Capacity - registrationCount
export const spotAvailability = (id: number): number => {

    const event = events.find(event => event.id === id);

    if(!event){
        throw new Error("Event not found");
    };

    const availableSpot: number = event.capacity - event.registrationCount;

    return availableSpot;
}

//export function calculatePopularityScore
//popularityScore = (registrationCount / capacity) * 100
export const calculatePopularityScore = (id: number): EventPopularty =>{

    const event = events.find(event => event.id === id);

    if(!event){
        throw new Error("Event not found");
    };

    const popularityScore: number = (event.registrationCount/event.capacity) * 100;

    const popularityTier: string =
        popularityScore > 90 ? `Hot`:
        popularityScore >= 70 ? `Popular`:
        popularityScore >= 50 ? `Moderate`:
        popularityScore >= 25 ? `Building`:
        `New`;

    return{
        id: event.id,
        name: event.name,
        date: event.date,
        capacity: event.capacity,
        registrationCount: event.registrationCount,
        popularityScore,
        popularityTier
    };
    
}

