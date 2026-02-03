require('dotenv').config();
const Store = require('./models/Store');
const connectDB = require('./config/database');

// Sample store data
const sampleStores = [
  {
    name: 'Downtown Store',
    address: '123 Main Street, New York, NY 10001',
    location: {
      type: 'Point',
      coordinates: [-74.0060, 40.7128] // New York City
    },
    phone: '(212) 555-0101',
    hours: 'Mon-Sat: 9AM-8PM, Sun: 10AM-6PM'
  },
  {
    name: 'Central Park Store',
    address: '456 Park Avenue, New York, NY 10022',
    location: {
      type: 'Point',
      coordinates: [-73.9654, 40.7829] // Near Central Park
    },
    phone: '(212) 555-0102',
    hours: 'Mon-Sat: 8AM-9PM, Sun: 9AM-7PM'
  },
  {
    name: 'Brooklyn Store',
    address: '789 Brooklyn Bridge Road, Brooklyn, NY 11201',
    location: {
      type: 'Point',
      coordinates: [-73.9969, 40.7061] // Brooklyn
    },
    phone: '(718) 555-0103',
    hours: 'Mon-Fri: 9AM-7PM, Sat-Sun: 10AM-6PM'
  },
  {
    name: 'Queens Store',
    address: '321 Queens Boulevard, Queens, NY 11101',
    location: {
      type: 'Point',
      coordinates: [-73.9442, 40.7282] // Queens
    },
    phone: '(718) 555-0104',
    hours: 'Mon-Sat: 9AM-8PM, Sun: 11AM-5PM'
  },
  {
    name: 'Manhattan Store',
    address: '654 Broadway, New York, NY 10012',
    location: {
      type: 'Point',
      coordinates: [-73.9963, 40.7256] // Manhattan
    },
    phone: '(212) 555-0105',
    hours: 'Mon-Sat: 10AM-9PM, Sun: 12PM-6PM'
  },
  {
    name: 'Upper East Side Store',
    address: '987 Lexington Avenue, New York, NY 10021',
    location: {
      type: 'Point',
      coordinates: [-73.9595, 40.7681] // Upper East Side
    },
    phone: '(212) 555-0106',
    hours: 'Mon-Sat: 9AM-8PM, Sun: 10AM-7PM'
  },
  {
    name: 'Harlem Store',
    address: '147 125th Street, New York, NY 10027',
    location: {
      type: 'Point',
      coordinates: [-73.9496, 40.8075] // Harlem
    },
    phone: '(212) 555-0107',
    hours: 'Mon-Sat: 8AM-8PM, Sun: 9AM-6PM'
  },
  {
    name: 'Staten Island Store',
    address: '258 Richmond Road, Staten Island, NY 10301',
    location: {
      type: 'Point',
      coordinates: [-74.0776, 40.6415] // Staten Island
    },
    phone: '(718) 555-0108',
    hours: 'Mon-Sat: 9AM-7PM, Sun: 10AM-5PM'
  }
];

async function seedDatabase() {
  try {
    await connectDB();

    // Clear existing stores
    await Store.deleteMany({});
    console.log('Cleared existing stores');

    // Insert sample stores
    await Store.insertMany(sampleStores);
    console.log(`Inserted ${sampleStores.length} stores`);

    // Verify index
    const indexes = await Store.collection.getIndexes();
    console.log('Indexes:', indexes);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
