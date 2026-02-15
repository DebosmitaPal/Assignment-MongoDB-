//creating email to be unique
db.users.createIndex({ email: 1 }, { unique: true });

db.users.insertOne({
  _id: "u1",
  name: "Debosmita",
  email: "debo@gmail.com",
  password: "1234",
  role: "student",   
  createdAt: new Date(),
  isVerified: false
});

db.users.insertOne({
  _id: "u2",
  name: "Soumyosish",
  email: "soumyo@gmail.com",
  password: "5678",
  role: "student",   
  createdAt: new Date(),
  isVerified: false
});

db.users.insertOne({
  _id: "u3",
  name: "Diya",
  email: "diya@gmail.com",
  password: "8765",
  role: "instructor",   
  createdAt: new Date(),
  isVerified: true
});

db.users.insertOne({
  _id: "u4",
  name: "Anita Verma",
  email: "anita@gmail.com",
  password: "4321",
  role: "instructor",   
  createdAt: new Date(),
  isVerified: true
});

