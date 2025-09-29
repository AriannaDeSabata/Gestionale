import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    nameProject: {
        type: String
    },
    status:{
        type: String,
        enum: ['In Attesa', 'In Corso', 'Completato', 'Archiviato'],
        default: 'In Attesa'
    },
    description:{
        type: String
    },
    dueDate: {
        type: Date
    },
    customer : {
        type: mongoose.Schema.ObjectId,
        ref : "Customers"
    }

},
{
    timestamps : true
})


const projectModel = mongoose.model('Projects', projectSchema)

export default projectModel