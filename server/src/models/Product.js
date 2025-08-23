import mongoose, { Schema } from 'mongoose';

const ProductSchema = new Schema({
name: { type: String, required: true },
description: { type: String, default: '' },
price: { type: Number, required: true, index: true },
imageUrl: { type: String, default: '' },
categories: { type: [String], index: true, default: [] },
brand: { type: String, index: true, required: true },
attributes: {
color: { type: String, index: true },
size: { type: String, index: true },
memoryGB: { type: Number, index: true }
}
}, { timestamps: true });

ProductSchema.index({ name: 'text', description: 'text' });

export default mongoose.model('Product', ProductSchema);