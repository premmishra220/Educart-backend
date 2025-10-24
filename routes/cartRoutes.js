import express from 'express';
import Cart from '../models/Cart.js';
const router = express.Router();

// Get cart by user
router.get('/:userId', async(req,res)=>{
  const cart = await Cart.findOne({userId:req.params.userId});
  res.json(cart);
});

// Update cart
router.post('/:userId', async(req,res)=>{
  const {products} = req.body;
  let cart = await Cart.findOne({userId:req.params.userId});
  if(cart){
    cart.products = products;
    await cart.save();
  }else{
    cart = await Cart.create({userId:req.params.userId, products});
  }
  res.json(cart);
});

export default router;
