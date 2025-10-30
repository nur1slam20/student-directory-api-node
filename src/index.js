const { createServer } = require('http');
const dotenv = require('dotenv');
dotenv.config();

const app = require('./app');

const port = process.env.PORT || 8000;
const server = createServer(app);

server.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${port}`);
});

module.exports = server;


