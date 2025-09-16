const express = require('express');
const app = express();
app.use(express.json());

const courses = [
    {id:1, name:'course1'},
    {id:2, name:'course2'},
    {id:3, name:'course3'},
]


//get
app.get('/', (req, res) => {
    res.send('Hello world');
});

//post: to create a new object
app.post('/api/courses', (req, res) => {
    const course = {
        id: courses.length + 1,
        name:req.body.name
    };
    courses.push(course);
    res.send(course);
});

//put: for updating resources
app.put('/api/courses/:id', (req, res) => {
const course = courses.find(c => c.id === parseInt(req.params.id));
if(!course) res.status(404).send('the coyrse with the given id was not found');

const schema = {
    name: joi.string().min(3).required()
};
const result = Joi.validate(req.body.schema);
if (result.error) {
    res.status(400).send(result.error.details[0].message);
    return;
}

//update the course
course.name = req.body.name;
res.send(course);
});

const port = 5000;

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`)
});