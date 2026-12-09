require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: String,
  description: String,
  tech: [String],
  link: String
}, { timestamps: true });

const messageSchema = new mongoose.Schema({
  name: String, email: String, message: String
}, { timestamps: true });

const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);
const Message = mongoose.models.Message || mongoose.model("Message", messageSchema);

const demoProjects = [
  { _id:"p1", title:"BlueGuard AI", category:"AI • Smart Marine Safety",
    description:"A smart marine assistance concept focused on fishermen's safety with GPS awareness, maritime boundary alerts, weather updates and SOS support.",
    tech:["AI","GPS","GIS","Safety"], link:"#contact" },
  { _id:"p2", title:"Java Problem Solving", category:"Programming",
    description:"A collection of Java practice programs exploring programming fundamentals, conditional logic, loops and object-oriented concepts.",
    tech:["Java","OOP","Logic"], link:"#contact" },
  { _id:"p3", title:"Personal Portfolio", category:"Web Development",
    description:"A responsive full-stack portfolio built to present my profile, skills and projects with a contact form and database-ready backend.",
    tech:["HTML","CSS","JavaScript","Node.js"], link:"#contact" }
];

let connectionPromise;
async function connectDatabase() {
  if (!process.env.MONGODB_URI) return false;
  if (mongoose.connection.readyState === 1) return true;
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGODB_URI)
      .then(() => true)
      .catch(err => { connectionPromise = null; console.error("MongoDB connection error:", err.message); return false; });
  }
  return connectionPromise;
}
app.use(async (req,res,next) => {
  req.databaseConnected = await connectDatabase();
  next();
});

app.get("/api/health", (req,res) =>
  res.json({ status:"ok", database:req.databaseConnected ? "connected" : "demo mode" })
);

app.get("/api/projects", async (req,res) => {
  try {
    if (!req.databaseConnected) return res.json(demoProjects);
    const data = await Project.find().sort({createdAt:-1});
    res.json(data.length ? data : demoProjects);
  } catch(e) { res.status(500).json({error:"Could not load projects"}); }
});

app.post("/api/projects", async (req,res) => {
  if (!req.databaseConnected) return res.status(503).json({error:"Connect MongoDB before adding projects."});
  try {
    const {title,category,description,tech,link}=req.body;
    if(!title || !description) return res.status(400).json({error:"Title and description are required."});
    const item=await Project.create({title,category,description,tech:Array.isArray(tech)?tech:[],link});
    res.status(201).json(item);
  } catch(e) { res.status(400).json({error:"Unable to save project"}); }
});

app.post("/api/contact", async (req,res) => {
  try {
    const {name,email,message}=req.body;
    if(!name || !email || !message) return res.status(400).json({error:"Please complete every field."});
    if(req.databaseConnected) await Message.create({name,email,message});
    else console.log("Contact message (demo mode):", {name,email,message});
    res.status(201).json({success:true,message:"Thanks! Your message has been received."});
  } catch(e) { res.status(500).json({error:"Unable to send message. Try again."}); }
});

app.get("*",(req,res)=>res.sendFile(path.join(__dirname,"public","index.html")));

module.exports = app;

if (require.main === module) {
  const port=process.env.PORT||3000;
  app.listen(port,()=>console.log(`Portfolio running at http://localhost:${port}`));
}