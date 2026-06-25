import express from "express";
import cors from "cors";
import mongoose from "mongoose";
const app = express();
app.use(express.json());
app.use(cors());
mongoose
  .connect("mongodb://127.0.0.1:27017/studentdb")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);



  });
const studentSchema = new mongoose.Schema({
  name: String,
  roll: Number,
  age: Number,
  image: String
});
const Student = mongoose.model("Student", studentSchema);

app.post("/post", async (req, res) => {
    const { name, roll, age, image } = req.body;
    const student = new Student({name,roll,age,image});
    await student.save();
    console.log("Posted Successfully");
    res.json(student);
});

app.get("/get", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.get("/get/:id", async (req, res) => {
    const student = await Student.findById(req.params.id);
    res.json(student);
});

app.delete("/delete/:id", async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);
    res.json(student);
});

const PORT = 1000;
app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});
