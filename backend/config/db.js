import dns from 'node:dns';
import mongoose from 'mongoose';

// Atlas (mongodb+srv://) needs an SRV DNS lookup. On some Windows machines
// Node only sees 127.0.0.1 as its DNS server, which refuses the query
// (querySrv ECONNREFUSED). Fall back to public resolvers in that case.
export const ensureUsableDns = () => {
  if (!(process.env.MONGO_URI || '').startsWith('mongodb+srv://')) {
    return;
  }
  const servers = dns.getServers();
  const loopbackOnly = servers.length > 0 && servers.every((s) => s === '127.0.0.1' || s === '::1');
  if (loopbackOnly) {
    dns.setServers(['1.1.1.1', '8.8.8.8']);
  }
};

const connectDB = async () => {
  try {
    ensureUsableDns();
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nukkd');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
