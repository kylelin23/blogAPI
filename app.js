
require("dotenv").config()

const express = require('express')
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

const mongoose = require('mongoose')

mongoose.connect(process.env.MONGO_URI).then(()=>{console.log("MONGO_URI Connected !")}).catch((err)=>console.error("Mongo URI failed to connect: ", err))

const blogSchema = {
    title: String,
    content: String,
}

const Blog = mongoose.model("Blog", blogSchema);

app.get('/blogs', async (req, res) => {
    try {
        const blogs = await Blog.find({});
        res.json(blogs)
    }
    catch(err){
        res.status(500).json({error: err.message})
    }
})


app.get('/blogs/:blogTitle', async (req, res) => {
    try {
        const blogs = await Blog.find({title : req.params.blogTitle});
        res.json(blogs)
    }
    catch (err){
        res.status(500).json({error: err.message});
    }
})

app.post('/blogs', async(req, res) => {
    try {
        const title = req.body.title;
        const content = req.body.content;
        const blog = new Blog ({
            title: title,
            content: content,
        })
        const newBlog = await blog.save()
        res.status(201).json(newBlog)
    }
    catch(err){
        res.status(500).json({error : err.message});
    }
})

app.delete('/blogs', async(req, res) => {
    try {
        const result = await Blog.deleteOne({title : req.body.blogTitle});
        res.json(result)
    }
    catch (err){
        res.status(500).json({error: err.message})
    }
})

app.listen(3000, () => {
    console.log("listening on http://localhost:3000");
})