
import { useLocation } from "react-router-dom";
import {
  Card, CardContent, Typography, Button, Stack,
  CircularProgress
} from "@mui/material";
import { useEffect, useState } from "react";
import { getFlights } from "./fakeApi";
import {FormControl, InputLabel, Select, MenuItem} from "@mui/material";

export default function ResultsPage() {
  const location = useLocation();
  const data = location.state;

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  const [sortOption, setSortOption] = useState("");

  useEffect(() => {
    console.log("calling fake API...");
    getFlights().then((results) => {
      setFlights(results);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <Typography variant="h5" gutterBottom>Flight Results</Typography>
      {data && (
        <Typography variant="subtitle1" gutterBottom>
          Showing flights from <b>{data.from}</b> to <b>{data.to}</b> on <b>{data.date}</b>
        </Typography>
      )}

      {/* Show loading spinner */}
      {loading && (
        <div style={{ marginTop: "40px" }}>
          <CircularProgress />
          <Typography>Loading Flights...</Typography>
        </div>
      )}

        <FormControl sx={{width:200, mb:3}}>
            <InputLabel>Sort By</InputLabel>
            <Select 
                value={sortOption} 
                label="Sort By"
                onChange={(event) => setSortOption(event.target.value)}>
            
            <MenuItem value="priceLow">Price: Low to High</MenuItem>
            <MenuItem value="priceHigh">Price: High to Low</MenuItem>
            <MenuItem value="airline">Airline: A to Z</MenuItem>

            </Select>
        </FormControl>

      {/* Show flight cards after loading */}
      {!loading && (
        <Stack spacing={2} mt={3}>
          {flights.map((flight, index) => (
            <Card key={index} sx={{ padding: 2 }}>
              <CardContent>
                <Typography variant="h6">{flight.airline}</Typography>
                <Typography variant="body1" color="textSecondary">
                  Price: <b>{flight.price}</b>
                </Typography>
                <Typography variant="body2" mt={1}>
                  Departure: {flight.depart} Arrival: {flight.arrive}
                </Typography>
                <Typography variant="body2">
                  Duration: {flight.duration}
                </Typography>
                <Button variant="contained" sx={{ mt: 2 }}>
                  Track this Flight
                </Button>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </div>
  );
}
