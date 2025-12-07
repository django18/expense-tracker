import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from './src/models/User';
import { Transaction } from './src/models/Transaction';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/expense-tracker';

const viewData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('\n📊 ===== DATABASE CONTENTS =====\n');

    const users = await User.find();
    console.log('👥 USERS:');
    console.log(JSON.stringify(users, null, 2));

    const transactions = await Transaction.find();
    console.log('\n💰 TRANSACTIONS:');
    console.log(JSON.stringify(transactions, null, 2));

    await mongoose.connection.close();
  } catch (error) {
    console.error('Error:', error);
  }
};

viewData();
