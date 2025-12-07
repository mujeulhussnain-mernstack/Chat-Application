import mongoose from "mongoose"
const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connection successfull.")
  } catch (error) {
    console.log("An error occur while connecting to the MongoDB.", error)    
  }
}

export default dbConnection
