import { MongoClient } from 'mongodb';

const client = new MongoClient('mongodb://localhost:27017', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

client.connect()
  .then(() => {
    const db = client.db('artists');

    return db.command({
      collMod: 'artists',
      validator: {
        $and: [
          { age: { $gte: 15, $lte: 45, $type: 'number' } },
          { yearsActive: { $gte: 0, $lte: 15, $type: 'number' } },
          { name: { $type: 'string' } },
          { genre: { $type: 'string' } }
        ]
      }
    })
    .then(() => {
      console.log('Mod Success');
      process.exit(0);
    })
    .catch((e) => {
      console.log('Mod Failed', e);
      process.exit(1);
    });
  });
