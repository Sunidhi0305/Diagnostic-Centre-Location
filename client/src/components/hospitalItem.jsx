
import react from "react";
import { Link } from "react-router-dom";
function HospitalItem(props) {
    const {hospital} = props;
    console.log(hospital)
    console.log(hospital.name);
    return(
        <div className = "hospital-card">
            <div className = "hospital-image">
                <img src = {hospital.image} alt = "Hospital-Image" className="hospital-image"/>
            </div>
            <div className="hospital-name">
                <Link to = "/Doctor" state = {{name:hospital.name}} className="link">{hospital.name}</Link>
                <div className = "hospital-rating">{hospital.rating}</div>
            </div>

            <div className = "hospital-address">{hospital.address}</div>
            <div className = "hospital-address">Contact: {hospital.contact}</div>
        </div>
    );
}

export default HospitalItem;