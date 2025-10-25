const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  Name: { type: String, required: true },
  Price: { type: Number, required: true },
  Type: String,
  Category: String,
  Description: String,
  created_at: { type: Date, default: Date.now },
  imageUrl:{type:String,default:""}
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
