const express = require('express');
const fs = require('fs');

const app = express();

function readReport(path, callback) {
  fs.readFile(path, 'utf-8', (err, data) => {
    if (err) {
      callback(new Error('Cannot load the database'));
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
    callback(null, report);
  });
}

app.get('/', (req, res) => {
  res.type('text/plain');
  res.send('Hello Holberton School!');
});

app.get('/students', (req, res) => {
  res.type('text/plain');
  readReport(process.argv[2], (error, report) => {
    if (error) {
      res.send(`This is the list of our students\n${error.message}`);
      return;
    }
    res.send(`This is the list of our students\n${report}`);
  });
});

app.listen(1245);

module.exports = app;
