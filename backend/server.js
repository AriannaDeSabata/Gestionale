import express from 'express'
import "dotenv/config"
import mongoose from 'mongoose'
import cors from 'cors'
import customersRoutes from './routes/customersRoutes.js'
import projectRoute from './routes/projectRoutes.js'

const app = express()

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use('/api/customers', customersRoutes)
app.use('/api/projects', projectRoute)


app.get('/', (req, res)=>{
    res.json({message: "app connect"})
})

const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("✅ MongoDB connected")
        app.listen(process.env.PORT, ()=>{
            console.log("🚀 Server is running on " + process.env.PORT)
        })

    } catch (error) {
        console.error("❌ MongoDB connection error:", error)
        process.exit(1)
    }
}
connectDB()