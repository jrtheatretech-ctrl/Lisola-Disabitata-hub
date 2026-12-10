import { Client } from 'appwrite';

const client = new Client()
  .setEndpoint('https://nyc.cloud.appwrite.io/v1')
  .setProject('6b1b03bd0014cb7504df');

const response = await client.ping();
console.log('Ping response:', response);
