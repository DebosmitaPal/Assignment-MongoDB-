db.reviews.insertOne({
  _id: "r1",
  courseId: "c1",      
  studentId: "u1",     
  rating: 5,          
  comment: "Very easy to understand.",
  createdAt: new Date()
});

db.reviews.insertOne({
  _id: "r2",
  courseId: "c2",
  studentId: "u2",
  rating: 4,
  comment: "Good content but needs more practical examples.",
  createdAt: new Date()
});
