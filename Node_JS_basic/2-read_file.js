const fs = require('fs');

function countStudents(path) {
  let content;
  try {
    content = fs.readFileSync(path, 'utf-8');
  } catch (error) {
    throw new Error('Cannot load the database');
  }

  const lines = content.split('\n');
  const students = [];
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i] !== '') {
      students.push(lines[i].split(','));
    }
  }
  console.log(`Number of students: ${students.length}`);

  const fields = {};
  for (let i = 0; i < students.length; i += 1) {
    const firstname = students[i][0];
    const field = students[i][3];
    if (!fields[field]) {
      fields[field] = [];
    }
    fields[field].push(firstname);
  }
  Object.keys(fields).forEach((field) => {
    const list = fields[field].join(', ');
    console.log(`Number of students in ${field}: ${fields[field].length}. List: ${list}`);
  });
}

module.exports = countStudents;
