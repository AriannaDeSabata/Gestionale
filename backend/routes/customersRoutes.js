import express from 'express'
import customersModel from '../models/CustomersModel.js'
import projectModel from '../models/ProjectModel.js'


const route = express.Router()

//recupero di tutti i clienti
route.get('/' , async(req, res) =>{
    try {
        const customers = await customersModel.find()
        .populate({
            path: "projects",
            select: ["nameProject", "status", "description", "dueDate"]
        })

        res.status(200).json(customers)

    } catch (error) {
        console.error('Errore nel recupero dati:', error)
        res.status(500).json({ error: 'Errore interno del server' })
    }
})

route.get('/:id', async(req,res)=>{
    const id = req.params.id
    try {
        const customer = await customersModel.findById(id)
        .populate({
            path: "projects",
            select: ["nameProject", "status", "description", "dueDate"]
        })
        res.status(200).json(customer)

    } catch (error) {
        console.error('Errore nel recupero dati:', error)
        res.status(500).json({ error: 'Errore interno del server' })
    }
})


//aggiungo un cliente
route.post('/', async(req,res)=>{
    try {
        const newCustomer = new customersModel(req.body)
        const customerSave = await newCustomer.save()
        res.status(200).json({
            messae: "Cliente aggiunto con successo",
            customerSave
        })

    } catch (error) {
        console.error("Errore : nell'aggiunta dei dati", error)
        res.status(500).json({
            error: 'Errore interno al Server'
        })
    }
})

route.put('/:id', async(req ,res)=>{

        const obj = req.body
        const id = req.params.id
    try {

        const customerUpdate = await customersModel.findByIdAndUpdate(id, obj, {new: true})

        res.status(200).json({
            message: "Cliente aggiornato con successo",
            customerUpdate
        })

    } catch (error) {
        console.error("Errore nell'aggiornamento dei dati:", error)
        res.status(500).json({
            error: "Errore interno al server"
        })        
    }
})

route.delete("/:id", async(req, res)=>{
    const id = req.params.id
    try {
        const projects = await projectModel.find({customer : id})
        const projectsId = projects.map(project => project._id)
        await projectModel.deleteMany({_id: {$in: projectsId} })

        await customersModel.findByIdAndDelete(id)

        res.status(200).json({message: "Cliente cancellato con successo"})
        
    } catch (error) {
        console.error("Errore nell'eliminazione dei dati:", error)
        res.status(500).json({
            error: "Errore interno al server"
        })   
    }
})



export default route