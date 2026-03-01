const express = require("express");
const DiagnosticCentre = require("../Models/DiagnosticCentre");
const Doctor = require("../Models/Doctor");


const router = express.Router();

//Fetch hospital details
router.post('/getCenters',async(req,res)=>{
    try{
        // console.log(req.body);
        let diagnosticCentre = await DiagnosticCentre.find({city:req.body.city});
        res.json(diagnosticCentre);
    }
    catch(error){
        console.log(error.message);
        res.status(500).send("Internal server error");
    }
})

//Fetch Doctors Details
router.post('/getDoctors',async(req,res)=>{
    try{
        console.log(req.body.HOSPITAL);
        let doctor = await Doctor.find({HOSPITAL:req.body.HOSPITAL});
        res.json(doctor);
    }
    catch(error){
        console.log(error.message);
        res.status(500).send("Internal server error");
    }
})

module.exports = router;