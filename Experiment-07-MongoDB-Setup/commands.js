use studentDB
db.createCollection("students")
db.students.insertOne({ rollNo: "ECE001", name: "Aman Kumar", age: 20, branch: "ECE" })
db.students.find()
