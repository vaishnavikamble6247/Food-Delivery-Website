import userModel from "../models/userModel.js"

// ADD ITEM TO CART
const addToCart = async (req, res) => {
    // console.log("req.userId:", req.userId);
    try {

        let userData = await userModel.findById(req.userId)

        let cartData = userData.cartData || {}   // ✅ safety

        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1
        } else {
            cartData[req.body.itemId] += 1
        }

        await userModel.findByIdAndUpdate(req.userId, { cartData })

        res.json({ success: true, message: "Added to Cart" })

    } catch (error) {

        console.log(error)
        res.json({ success: false, message: "Error" })

    }
}


// REMOVE ITEM FROM CART
const removeFromCart = async (req, res) => {

    try {

        let userData = await userModel.findById(req.userId)

        let cartData = userData.cartData || {}   // ✅ safety

        if (cartData[req.body.itemId] > 0) {
            cartData[req.body.itemId] -= 1
        }

        await userModel.findByIdAndUpdate(req.userId, { cartData })

        res.json({ success: true, message: "Removed From Cart" })

    } catch (error) {

        console.log(error)
        res.json({ success: false, message: "Error" })

    }
}


// GET CART DATA
const getCart = async (req, res) => {

    try {

        let userData = await userModel.findById(req.userId)
        if (!userData) {
            return res.json({ success: false, message: "User not found" });
        }
        let cartData = userData.cartData || {}   // ✅ safety

        res.json({ success: true, cartData })

    } catch (error) {

        console.log(error)
        res.json({ success: false, message: "Error" })

    }
}

export { addToCart, removeFromCart, getCart }