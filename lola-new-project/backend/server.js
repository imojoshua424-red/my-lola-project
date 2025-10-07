const http = require('http');
const url = require('url');

let contacts = 18;
let terminals = 18;
let terminalsDB = [];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
 
  res.setHeader('Access-Control-Allow-Origin', '*');
 
  if (req.method === 'GET') {
    if (parsedUrl.pathname === '/') {
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({
        contacts: contacts,
        terminals: terminals,
        terminalsDB: terminalsDB
      }));
    }
    else if (parsedUrl.pathname === '/upload') {
      contacts += 2;
      terminals += 2;
     
      terminalsDB = [];
      terminalsDB.push({
        id: 1,
        terminal_id: 'POS001',
        customer: 'John Doe',
        phone: '+2348012345678',
        status: 'inactive'
      });
      terminalsDB.push({
        id: 2,
        terminal_id: 'POS002',
        customer: 'Jane Smith',
        phone: '+2348023456789',
        status: 'inactive'
      });
     
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({
        success: true,
        message: 'CSV Uploaded: 2 contacts, 2 terminals'
      }));
    }
    else if (parsedUrl.pathname === '/update') {
      const terminalId = parseInt(parsedUrl.query.id);
      const status = parsedUrl.query.status;
     
      const terminal = terminalsDB.find(t => t.id === terminalId);
      if (terminal) {
        terminal.status = status;
      }
     
      res.writeHead(200, {'Content-Type': 'application/json'});
      res.end(JSON.stringify({
        success: true,
        message: 'Status updated'
      }));
    }
  }
});

server.listen(3000, () => {
  console.log('Simple Server: http://localhost:3000');
}); 