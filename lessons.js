db.lessons.insertOne({
  _id: "l1",
  courseId: "c1",   
  title: "Introduction to MERN Stack",
  videoUrl: "https://example.com/video1",
  duration: 30,  
  order: 1
});

db.lessons.insertOne({
  _id: "l2",
  courseId: "c2",
  title: "Learning Javascript using DOM",
  videoUrl: "https://example.com/video2",
  duration: 25,
  order: 2
});
