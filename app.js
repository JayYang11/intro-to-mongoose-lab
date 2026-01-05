const prompt = require('prompt-sync')();
const mongoose = require('mongoose');
require('dotenv').config();
const Customer = require('./models/customer');

mongoose.connect('mongodb+srv://testuser:nKRMYbYYaBXbaQoM@cluster0.vgsmanx.mongodb.net/crm?retryWrites=true&w=majority');

console.log('Welcome to the CRM\n');

const mainMenu = function() {
  console.log('What would you like to do?\n');
  console.log('  1. Create a customer');
  console.log('  2. View all customers');
  console.log('  3. Update a customer');
  console.log('  4. Delete a customer');
  console.log('  5. Quit\n');
  
  const choice = prompt('Number of action to run: ');
  
  if (choice === '1') {
    createCustomer();
  } else if (choice === '2') {
    viewCustomers();
  } else if (choice === '3') {
    updateCustomer();
  } else if (choice === '4') {
    deleteCustomer();
  } else if (choice === '5') {
    quit();
  } else {
    console.log('Invalid choice');
    mainMenu();
  }
};

const createCustomer = async function() {
  const name = prompt('What is the customer name? ');
  const age = prompt('What is the customer age? ');
  
  const customer = await Customer.create({
    name: name,
    age: age
  });
  
  console.log('Customer created:', customer);
  mainMenu();
};

const viewCustomers = async function() {
  const customers = await Customer.find({});
  
  console.log('\nBelow is a list of customers:\n');
  customers.forEach(function(customer) {
    console.log('id: ' + customer._id + ' -- Name: ' + customer.name + ', Age: ' + customer.age);
  });
  console.log('');
  
  mainMenu();
};

const updateCustomer = async function() {
  const customers = await Customer.find({});
  
  console.log('\nBelow is a list of customers:\n');
  customers.forEach(function(customer) {
    console.log('id: ' + customer._id + ' -- Name: ' + customer.name + ', Age: ' + customer.age);
  });
  
  const id = prompt('\nCopy and paste the id of the customer you would like to update here: ');
  const name = prompt('What is the customers new name? ');
  const age = prompt('What is the customers new age? ');
  
  await Customer.findByIdAndUpdate(id, {
    name: name,
    age: age
  });
  
  console.log('Customer updated\n');
  mainMenu();
};

const deleteCustomer = async function() {
  const customers = await Customer.find({});
  
  console.log('\nBelow is a list of customers:\n');
  customers.forEach(function(customer) {
    console.log('id: ' + customer._id + ' -- Name: ' + customer.name + ', Age: ' + customer.age);
  });
  
  const id = prompt('\nCopy and paste the id of the customer you would like to delete here: ');
  
  await Customer.findByIdAndDelete(id);
  
  console.log('Customer deleted\n');
  mainMenu();
};

const quit = function() {
  console.log('Exiting...');
  mongoose.connection.close();
  process.exit();
};

mainMenu();