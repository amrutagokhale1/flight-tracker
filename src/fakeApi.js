
export const dummyFlights= [
    {
        airline: "IndiGo",
        price:"12000",
        depart:"10:20 AM",
        arrive:"12:30 PM",
        duration : "2h 10m"
    }, 
    {
        airline: "Air India",
        price:"14500",
        depart:"9:45 AM",
        arrive:"12:15 PM",
        duration : "2h 30m"
    },
    {
        airline: "Akasa",
        price:"13200",
        depart:"6:00 PM",
        arrive:"8:10PM",
        duration : "2h 10m"
    }
 ];

 export function getFlights(){
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve(dummyFlights);
        }, 1500);
    })
 }
