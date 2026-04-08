import mongoose  from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://Vaishnavi:6247@cluster0.snecdoo.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}