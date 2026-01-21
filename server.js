const express = require('express')

const app = express()

app.get('/', function(req,res){
    res.send('This is Home Page')
})
app.get('/about', function(req,res){
    res.send('This is About Page')
})
app.get('/contact', function(req,res){
    res.send('This is contact Page')
})
app.get('/admin', function(req,res){
    res.send('This is admin Page')
})
app.get('/user', function(req,res){
    res.send('This is user Page')
})

app.listen(3000)