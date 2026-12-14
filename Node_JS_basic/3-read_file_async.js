const fs = require('fs');

function countStudents(path) {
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
      console.log(`Number of students: ${total}`);
      Object.keys(fields).forEach((field) => {
        console.log(`Number of students in ${field}: ${fields[field].length}. List: ${fields[field].join(', ')}`);
      });
      resolve();
    });
  });
}

module.exports = countStudents;
