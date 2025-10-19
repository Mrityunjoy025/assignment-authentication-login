import express from 'express'
import db from '../db.js'
import fetch from 'node-fetch'


const sessionHeader = "SIDQTYAVJZVJYYHSYSBWWFIKAKJDZMSB"


const router = express.Router()

// Get all todos for logged-in user
router.get('/', (req, res) => {
    const getTodos = db.prepare('SELECT * FROM todos WHERE user_id = ?')
    const todos = getTodos.all(req.userId)
    res.json(todos)
})

//Create a new todo
router.post('/', (req, res) => {
    const { task1, task2, task3, task4, task5, task6, task7, task8  } = req.body
    const insertTodo = db.prepare('INSERT INTO todos (user_id, firstName, lastName, phoneNo, emailId, dob, verificationId, fileNo, checkBox) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)')
    const result = insertTodo.run(parseInt(req.userId,10), task1, task2, task3, task4, task5, task6, task7, task8)
    
    res.json({id: result.lastInsertRowid, task1, task2, task3, task4, task5, task6, task7, task8, completed: 0})
})

//Update a todo
router.put('/:id', (req, res ) => {
  const { completed } = req.body
  const  { id } = req.params   
  const updatedTodo = db.prepare('UPDATE todos SET completed = ? WHERE id = ?')
  updatedTodo.run(completed, id)

  res.json({message: "Todo completed."})
 
})
 
//Delete a todo
router.delete('/:id', (req, res) => {
  const { id } = req.params
  const userId = req.userId
  const deleteTodo = db.prepare(`DELETE FROM todos WHERE id = ? AND user_id = ?`)
  deleteTodo.run(id, userId)

  res.json({message: "Todo deleted"})
})

//Call the digiIo api
router.post('/digiApi/:tabFlag', async (req, res) => {
  console.log('This is working');
  let apiUrl = "" 
  const { tabFlag } = req.params
  if(tabFlag == 0){
     apiUrl = "https://api.digio.in/client/v4/apis/kyc/fetch_id_data/AADHAR"
  } else if(tabFlag == 1){
     apiUrl = "https://api.digio.in/client/v4/apis/kyc/fetch_id_data/VOTER_ID"
  }else if(tabFlag == 2){
     apiUrl = "https://api.digio.in/client/v4/apis/kyc/fetch_id_data/PASSPORT"
  }else if(tabFlag == 3){
     apiUrl = "https://api.digio.in/client/v4/apis/kyc/fetch_id_data/PAN"
  }
  console.log(apiUrl)
   try{
     const requestBody = req.body

     const digiApiResponse = await fetch(apiUrl, {
      method: 'POST',
      headers : {
        'accept': 'application/json',
        'content-type': 'application/json',
         'x-session': sessionHeader
      },
      body: JSON.stringify(requestBody)
     })
     const digiData = await digiApiResponse.json()
     console.log(digiData, "hello")
     if(!digiApiResponse.ok){
      return res.status(digiApiResponse.status)
     }
   
     res.json(digiData)
  } catch(error) {
    console.log(error)
  }

})


export default router