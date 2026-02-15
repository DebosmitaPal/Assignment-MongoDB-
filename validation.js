db.runCommand({
  collMod: "reviews",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      properties: {
        rating: {
          bsonType: "number",   
          minimum: 1,
          maximum: 5,
          description: "Rating must be between 1 and 5"
        }
      }
    }
  }
});


//unique constraint-> same student must be review once
db.reviews.createIndex(
  { courseId: 1, studentId: 1 },
  { unique: true }
);

//by default provides a rating of 3
db.reviews.updateOne(
  { _id: "r3" },
  {
    $setOnInsert: {
      rating: 3,
      createdAt: new Date()
    }
  },
  { upsert: true }
);
