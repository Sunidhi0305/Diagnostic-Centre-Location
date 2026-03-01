import React ,{useContext} from "react";
import LocationContext from "../context/location/locationContext";
function Location(props){

    const context = useContext(LocationContext);
    const{location,changeLocation} = context;
    
    return(
        <form> 
            <select  value={location} onChange={e=>changeLocation(e.target.value)} placeholder="location">
                <option value="Hyderabad">Hyderabad</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Chennai">Chennai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Delhi">Delhi</option>
            </select>
        </form>
    )
}
export default Location;