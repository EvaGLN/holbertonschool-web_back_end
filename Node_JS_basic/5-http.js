const http = require('http');
const fs = require('fs');

function readReport(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf-8', (err, data) => {
      if (err) {
        reject(new Error('Cannot load the database'));
        return;
      }
      const lines = data.split('\n');
      const fields = {};
      let total = 0;
      for (let i = 1; i < lines.length; i += 1) {
        if (lines[i] !== '') {
          const columns = lines[i].split(',');
          if (!fields[columns[3]]) fields[columns[3]] = [];
          fields[columns[3]].push(columns[0]);
          total += 1;
        }
      }

      let report = `Number of students: ${total}`;
      Object.keys(fields).forEach((field) => {
        report += `\nNumber of students in ${field}: ${fields[field].length}. List: ${fields[field].join(', ')}`;
      });
      resolve(report);
    });
  });
}

const app = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain');

  if (req.url === '/') {
    res.statusCode = 200;
    res.end('Hello Holberton School!');
  } else if (req.url === '/students') {
    readReport(process.argv[2])
      .then((report) => {
        res.statusCode = 200;
        res.end(`This is the list of our students\n${report}`);
      })
      .catch((error) => {
        res.end(`This is the list of our students\n${error.message}`);
      });
  } else {
    res.statusCode = 404;
    res.end('Not found');
  }
});

app.listen(1245);

module.exports = app;
