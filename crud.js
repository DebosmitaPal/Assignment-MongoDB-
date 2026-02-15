//crud for user.js
//create means insert one more
db.users.insertOne({
  _id: "u5",
  name: "Dip",
  email: "dip@gmail.com",
  password: "2004",
  role: "student",   
  createdAt: new Date(),
  isVerified: false
});

db.users.insertOne({
  _id: "u6",
  name: "Priya",
  email: "priya@gmail.com",
  password: "9999",
  role: "instructor",   
  createdAt: new Date(),
  isVerified: true
});

db.users.insertOne({
  _id: "u7",
  name: "Rahul",
  email: "rahul@gmail.com",
  password: "9875",
  role: "instructor",   
  createdAt: new Date(),
  isVerified: true
});

//read
db.users.find();    //get all users
db.users.find({ role: "student" });   //get all students
db.users.find({ isVerified: true });   //find verified users
db.users.find().sort({ createdAt: -1 });   //read all latest updates
db.users.countDocuments({ role: "instructor" });    //count the users as instructors


//update
db.users.updateOne(     
  { _id: "u1" },
  { $set: { isVerified: true } }
);

db.users.updateOne(            
  { email: "soumyo@gmail.com" },
  { $set: { password: "a1b2c3" } }
);


//delete
db.users.deleteOne({ _id: "u7" });


//crud for courses.js
//create
db.courses.insertOne({
  _id: "c3",
  title: "React for Beginners",
  description: "Learn React from scratch.",
  price: 3999,
  instructorId: "u6",
  categoryId: "cat1",
  rating: 4.2,
  totalStudents: 50,
  level: "beginner"
});

db.courses.insertOne({
  _id: "c4",
  title: "Learn SQL and MongoDB ",
  description: "Know the backend",
  price: 1999,
  instructorId: "u6",
  categoryId: "cat3",
  rating: 4.2,
  totalStudents: 59,
  level: "intermediate"
});

//read
db.courses.find({ level: "beginner" });  //find all beginner courses
db.courses.find({ price: { $gt: 4000 } });  //find courses greater than 4000
db.courses.find().sort({ rating: -1 });     // show the courses  with highest rating in order

//update
db.courses.updateOne(   
  { _id: "c1" },
  { $set: { price: 5499 } }
);

db.courses.updateOne(   
  { _id: "c2" },
  { $inc: { totalStudents: 10 } }
);


//delete
db.courses.deleteOne({ _id: "c4" });
