import mongoose from 'mongoose';

const CartSchema = new mongoose.Schema({
  userId: String,
  products: [{ productId: String, quantity: Number }],
}, { timestamps: true });

export default mongoose.model('Cart', CartSchema);
