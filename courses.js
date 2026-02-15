db.courses.insertOne({
  _id: "c1",
  title: "Complete MERN Stack Development",
  description: "Learn MongoDB, Express, React, and Node.js from scratch.",
  price: 5999,
  instructorId: "u3",   
  categoryId: "cat1",     
  rating: 4.5,
  totalStudents: 120,
  level: "beginner",
});


db.courses.insertOne({
  _id: "c2",
  title: "Javascript Mastery",
  description: "Deep dive into advanced javascript.",
  price: 2999,
  instructorId: "u4",   
  categoryId: "cat2",     
  rating: 4.5,
  totalStudents: 70,
  level: "advanced",
});