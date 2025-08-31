import express from "express"



const app=express()
// this is app from express and its main goal is to
// listen of diff port like /,/a, /sd etc

const port=3000



// to take from frontend
app.use(express.json())

let teaData=[]
let nextId=1

app.post("/teas",(req,res)=>{
//    this req.body helps us get the data
    const {name,price}=req.body

    const newTea={id:nextId++,name,price }

    teaData.push(newTea)
    // send a response to tell everything is good
    res.status(201).send(newTea)
})


app.get('/teas',(req,res)=>{
    res.status(200).send(teaData)
})

// teas/:id
// is equivlane tto 
// teas/23


// add a new tea
app.get('/teas/:id',(req,res)=>{
  // if anything come in url you retieve it by using parmas
  // not re.body
  // like here id is coming from /teas/:id

//   get a tea with id
  const tea=teaData.find((t) => t.id === parseInt(req.params.id));
  if (!tea)
  {
     return res.status(404).send('Tea not found')
  }
//   send tea and status code 200
  res.status(200).send(tea)
})

// update tea

app.put('/teas/:id',(req,res)=>{
    const tea = teaData.find((t) => t.id === parseInt(req.params.id));
    if (!tea) {
      return res.status(404).send("Tea not found");
    }
    
    // get the info from frontend
    const {name,price}=req.body;

    tea.name=name
    tea.price=price

    res.send(200).send(tea)
})


app.delete('/teas/:id',(req,res)=>{
    const index=teaData.findIndex(t=>t.id===parseInt(req.params.id))

    if(index===-1)
    {
        return res.status(404).send("Tea not found")
    }

    teaData.splice(index,1)

    res.status(204).send("deleted");
})

 
// there will be diff types of request like
// get post fetch etc
app.get('/',(req,res)=>{
    res.send("Hello from vedansh and his car 🚗")
})

app.get('/ice-tea',(req,res)=>{
    res.send("What ice tea would you prefer!")
})
app.get('/twitter',(req,res)=>{
    res.send("hiteshdotcom")
})

app.listen(port,()=>{
    console.log(`Server is running at port:${port}...`)
})
// this listen a t port