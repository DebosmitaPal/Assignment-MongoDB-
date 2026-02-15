//making payment id unique
db.payments.createIndex({ transactionId: 1 }, { unique: true });

db.payments.insertOne({
  _id: "p1",
  studentId: "u1",        
  amount: 5999,
  paymentStatus: "completed",   
  transactionId: "DEBO1001",
  createdAt: new Date()
});

db.payments.insertOne({
  _id: "p2",
  studentId: "u2",
  amount: 2999,
  paymentStatus: "pending",
  transactionId: "SYO1002",
  createdAt: new Date()
});
