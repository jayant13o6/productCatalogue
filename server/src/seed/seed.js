import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { genMany } from './generate.js';
dotenv.config();
const MONGODB_URI = process.env.MONGO_URI
console.log(MONGODB_URI)
async function run() {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to Mongo for seeding');
    // await Product.collection.drop().catch(() => { });
    const docs = genMany(1000);
    await Product.insertMany(docs);
    console.log('Inserted', docs.length, 'products');
    await mongoose.disconnect();
    console.log('Done.');
}
run().catch((e) => { console.error(e); process.exit(1); });