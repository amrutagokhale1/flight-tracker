import react, {useState} from "react";
import { useNavigate } from "react-router-dom";
import {DatePicker} from "@mui/x-date-pickers/DatePicker"


export default function HomePage(){
    const[from, setFrom] = useState("");
    const[to, setTo] = useState("");
    const[date, setDate] = useState(null);   
    const navigate = useNavigate(); 

function handleSearch(event){
    event.preventDefault();

    navigate("/results", {
        state:{from, to, date:date ? date.format("YYYY-MM-DD") : ""}
    });
    
}
    return (
<div> 
<h2> Flight Fare Tracker</h2>
<form onSubmit={handleSearch}>
<input placeholder="From" value={from} onChange={(event)=>setFrom(event.target.value)}/>
<input placeholder="To" value={to} onChange={(event) => setTo(event.target.value)} />
{/* <input placeholder="Date" value={date} onChange={(event) => setDate(event.target.value)} /> */}
<DatePicker label="Select Date" value={date} onChange={(newValue) => setDate(newValue)} />

<button type="Submit"> Search </button>
</form>

</div>
    );
}







