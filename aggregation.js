//show top 3 highest rated course
db.courses.aggregate([
  { $sort: { rating: -1 } },
  { $limit: 3 }
])

//show total revenue per course
db.courses.aggregate([
  {
    $project: {
      _id: 0,
      title: 1,
      price: 1,
      totalStudents: 1,
      totalRevenue: { $multiply: ["$price", "$totalStudents"] }
    }
  }
]);
  

//instructors earning
db.enrollments.aggregate([
  {
    $lookup: {
      from: "courses",
      localField: "courseId",
      foreignField: "_id",
      as: "course"
    }
  },
  { $unwind: "$course" },

  {
    $group: {
      _id: "$course.instructorId",
      totalEarnings: { $sum: "$course.price" }
    }
  },

  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "_id",
      as: "instructor"
    }
  },

  { $unwind: "$instructor" },

  {
    $project: {
      _id: 0,
      instructorName: "$instructor.name",
      totalEarnings: 1
    }
  }
]);


//monthly revenue report
db.enrollments.aggregate([
  {
    $lookup: {
      from: "courses",
      localField: "courseId",
      foreignField: "_id",
      as: "course"
    }
  },
  { $unwind: "$course" },

  {
    $group: {
      _id: {
        year: { $year: "$enrolledAt" },
        month: { $month: "$enrolledAt" }
      },
      totalRevenue: { $sum: "$course.price" }
    }
  },

  {
    $project: {
      _id: 0,
      year: "$_id.year",
      month: "$_id.month",
      totalRevenue: 1
    }
  },

  {
    $sort: { year: 1, month: 1 }
  }
]);
