import { MongoClient } from "mongodb";
import 'dotenv/config';
const url = process.env.URL;
if (!url) {
    throw new Error('No db url in env');
}
export const client = new MongoClient(url);
function testConnection(client) {
    try {
        client.connect();
        client.close();
        return true;
    }
    catch (err) {
        return false;
    }
}
//# sourceMappingURL=connection.js.map