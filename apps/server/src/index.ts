import express from 'express'
import {db} from 'db'

const app = express()
const port = 3000

app.listen(port, async () => {
    const data = await db.query.usersTable.findMany()
    console.log(data)    
    console.log("Server is running")
})