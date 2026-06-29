// index.js
// where your node app starts

// init project
require('dotenv').config();
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC
var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 })); // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// Hello API endpoint...
app.get('/api/hello', function (req, res) {
  res.json({ greeting: 'hello API' });
});


// ----- REQUEST HEADER PARSER MICROSERVICE -----

app.get('/api/whoami', function (req, res) {
  // 1. Get the IP address (checking headers first for proxies, falling back to connection)
  const ipaddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  // 2. Get the preferred language from the 'accept-language' header
  const language = req.headers['accept-language'];

  // 3. Get the software info from the 'user-agent' header
  const software = req.headers['user-agent'];

  // Return the parsed information as a structured JSON object
  res.json({
    ipaddress: ipaddress,
    language: language,
    software: software
  });
});

// ----------------------------------------------


// listen for requests :)
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});