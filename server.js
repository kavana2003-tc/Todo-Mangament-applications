const express = require('express');
const cors = require('cors');
const {v4:uuidv4} = require('vvid');
const app = express ();
app.use(cors());
app.use(express.json());
let todos = [];
app.get('/api/todos'(req, res)= 
    res.json(tdos);
});
app.post('/api/todos',(req,res)=>{
    const{title}=req.body;
    if(!title) return res.stauts(400).json({message:'title required'})
});
const todo = {id:uuidv4(), title: title.trim(),completed: false };
todos.push(todo);
res.status(201).json(todo);
});
app.put('/api/todos/:id',(req,res)=>{
    const todo = todos.find(t => t.id === req.params.id);
if(!todo)return res.status(404).json({message:'not found'});
if(req.body.title!==undefined)todo.completed=req.body.completed;
res.json(todo);
});
app.delete('/api/todo/:i',(req,res)=>{
    todos = todos.filter(t => t.id!== req.params.id);
    res.json({message:'Deleted'});
});

app.listeb(3001, () => console.log('Server running on http://localhost:3001'));
 