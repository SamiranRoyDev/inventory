require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const Tenant = require('../modules/tenants/tenant.model');
const User = require('../modules/users/user.model');

(async () => {
  await connectDB();

  await mongoose.connection.dropDatabase();

  const tenantA = await Tenant.create({ name: 'Retail Store' });
  const tenantB = await Tenant.create({ name: 'Warehouse' });

  const ownerA = new User({
    tenantId: tenantA._id,
    name: 'Owner A',
    email: 'ownerA@test.com',
    role: 'OWNER',
  });
  await ownerA.setPassword('password123');
  await ownerA.save();

  const ownerB = new User({
    tenantId: tenantB._id,
    name: 'Owner B',
    email: 'ownerB@test.com',
    role: 'OWNER',
  });
  await ownerB.setPassword('password123');
  await ownerB.save();

  console.log('Seed completed');
  process.exit();
})();
