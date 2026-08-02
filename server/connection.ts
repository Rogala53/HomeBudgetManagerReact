import { MongoClient } from "mongodb";
import 'dotenv/config';

const uri = process.env.URI;
if (!uri) {
    throw new Error('No db uri in env');
}

export const db = new MongoClient(uri).db('hbm');

// console.log(db.listCollections());