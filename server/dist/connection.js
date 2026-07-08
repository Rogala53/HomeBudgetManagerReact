import { MongoClient } from "mongodb";
import 'dotenv/config';
const url = process.env.URL;
if (!url) {
    throw new Error('No db url in env');
}
export const db = new MongoClient(url).db('hbm');
//# sourceMappingURL=connection.js.map