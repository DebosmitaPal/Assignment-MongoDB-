//indexing on email
db.users.createIndex({ email: 1 }, { unique: true });

//indexing on courseid and student id
db.enrollments.createIndex(
  { courseId: 1, studentId: 1 },
  { unique: true }
);

//comparing performance before and after indexing
db.users.find({ email: "debo@gmail.com" }).explain("executionStats");
