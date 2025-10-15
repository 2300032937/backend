const { MongoClient } = require("mongodb");

// Replace with your MongoDB URI
const uri = "mongodb+srv://2300032937:PbiXinGZfwFE9M4I@cluster0.b7uftb4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
// For Atlas: "mongodb+srv://<2300032937>:<EQ9rAS1x5TACpyNJ>@cluster0.mongodb.net/"

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const database = client.db("school");         // database name
    const students = database.collection("students"); // collection name

    // Student document
    const student = { id: 101, name: "Hasini", email: "hasinig883@gmail.com", Course: "mswd" };

    // Insert one document
    const result = await students.insertOne(student);

    console.log('Student inserted with _id: ${result.insertedId}');
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();