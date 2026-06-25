const app = require('http');

const server = app.createServer((req, res) => {
  res.end('this is my web page');
})

server.listen(5000, () => {
  console.log('Server is listening port 5000...')
})