import express from 'express'
import mongoose from 'mongoose';

const router = express.Router()
router.post("/fooddata",async  (req, res) => {
     try {
        const db = mongoose.connection.db
        const foodCategory = await db.collection("yummyFoodCategory").find({}).toArray()
        const foodItems = await db.collection("yummyFoodItems").find({}).toArray()
        console.log(foodCategory)
        console.log(foodItems)
        res.send([foodItems,
        foodCategory])
     } catch (error) {
        res.status(500).json({sucess:false})
     }
  
});

export default router