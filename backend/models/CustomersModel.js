import mongoose from "mongoose";

const customersSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    surname:{
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    phone : {
        type: String
    },
    agency:{
        type: String,
        required: true
    },

    projects : [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : 'Projects'
        }
    ]

},
{
     timestamps: true
})


const customersModel = mongoose.model('Customers', customersSchema)

export default customersModel