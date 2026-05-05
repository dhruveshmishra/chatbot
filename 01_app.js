const express=require('express')
const app=express()

const { GoogleGenAI }=require('@google/genai')
const ai = new GoogleGenAI({apiKey:"AIzaSyBUm1UBiFrHeb8HTUrcaV0dPsy0qEY251c"});
app.use(express.static('public'))
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
    res.sendFile(__dirname + '/public/01_index.html')
})
app.post('/ask',async(req,res)=>{
    const {q}=req.body
    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: q,
    });
  console.log(response.text);
  res.send(response.text)
})

app.listen(3100,()=>{
    console.log("run kr ra h")
})

