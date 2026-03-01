const mongoose = require("mongoose");
const {Schema} = mongoose;

const DiagnosisSchema = new Schema({
    Name:{
        type:String,
        //required:true
    },
    Image:{

    },
    Address:{
        type:String,
        //required:true
    },
    City:{
        type:String
    },
    Contact:{
        type:Number,
        //required:true
    },
    Rating:{
        //required:true
    }

})

const DiagnosticCentre = mongoose.model('diagnosticcentres',DiagnosisSchema);

module.exports= DiagnosticCentre;