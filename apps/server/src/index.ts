import express from 'express'
import {db} from 'db'

const app = express()
const port = 3000

app.listen(port, async () => {
    
    console.log("Server is running")
})