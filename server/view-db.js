const mongoose = require('mongoose');

async function showDbData() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/goldenkey_db');
    console.log('Connected to MongoDB: goldenkey_db\n');

    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('=== COLLECTIONS IN DATABASE ===');
    collections.forEach(c => console.log(' • ' + c.name));
    console.log('===============================\n');

    for (const col of collections) {
      console.log(`\n--------------------------------------------------`);
      console.log(` COLLECTION: [ ${col.name} ]`);
      console.log(`--------------------------------------------------`);
      const docs = await mongoose.connection.db.collection(col.name).find().toArray();
      console.log(`Found ${docs.length} documents:\n`);
      docs.forEach((doc, idx) => {
        console.log(`[Document ${idx + 1}]`);
        console.log(JSON.stringify(doc, null, 2));
        console.log('');
      });
    }

    process.exit(0);
  } catch (err) {
    console.error('Error querying MongoDB:', err.message);
    process.exit(1);
  }
}

showDbData();
