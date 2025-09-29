import express from 'express'
import projectModel from '../models/ProjectModel.js'
import customersModel from '../models/CustomersModel.js'


const route = express.Router()

route.post("/", async (req,res)=>{
    try {
        const obj = {
            ...req.body,
            customer : req.body.customer
        }
        const newProject = new projectModel(obj)
        const projectSave = await newProject.save()

        await customersModel.findByIdAndUpdate(req.body.customer, {
             $push: { projects: newProject._id }
        })

        res.status(200).json({message: "Progetto aggiunto con successo ", projectSave})
    } catch (error) {
        console.error("Errore nel caricamento dati:" , error)
        res.status(500).json({error : "Errore interno al server"})
    }
})

route.get("/", async (req, res)=>{
        try {
            const projects = await projectModel.find()
            .populate({
                path: "customer",
                select: ["agency"]
            })
            res.status(200).json(projects)

        } catch (error) {
            console.error("Errore nel caricamento dati:" , error)
            res.status(500).json({error : "Errore interno al server"})
        }
})

route.put("/:id" , async(req,res)=>{
    const idProject = req.params.id
    const obj = req.body
    try {
        const projectUpdate = await projectModel.findByIdAndUpdate(idProject, obj, {new: true})

        res.status(200).json({
            message: "Cliente aggiornato con successo",
            projectUpdate
        })

    } catch (error) {
        console.error("Errore nell'aggiornamento dei dati:", error)
        res.status(500).json({
            error: "Errore interno al server"
        })        
    }
})

route.delete("/:id", async(req,res)=>{
    const idProject = req.params.id
    try {
        const projectToDelete = await projectModel.findById(idProject)

        await projectModel.findByIdAndDelete(idProject)
        await customersModel.findByIdAndUpdate(
            projectToDelete.customer,
            {$pull: { projects: idProject }}
        )
        res.status(200).json({message: "Progetto eliminato con successo"})
    } catch (error) {
        console.error("Errore nell'eliminazione dei dati:", error)
        res.status(500).json({error: "Errore interno al server"})
    }
})
export default route