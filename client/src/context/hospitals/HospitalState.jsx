import {useState} from "react";
import hospitalContext from "./hospitalContext";



const HospitalState = (props)=>{

    const host = "http://localhost:5000";
    const [hospitals,setHospitals] = useState([]);

    const getHospitals = async(city)=>{
        //API Call
        try{const response = await fetch(`${host}/api/fetchData/getCenters`,{
            method:"POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({city})
        });
        const data =  await response.json();
        setHospitals(data);
        }catch(error){
            console.log(error);
        }
    }

 
    return(
        <hospitalContext.Provider value = {{hospitals,getHospitals}}>
            {props.children}
        </hospitalContext.Provider>
    )
}

export default HospitalState;