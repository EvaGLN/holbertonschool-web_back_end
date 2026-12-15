import fs from 'fs';

function readDatabase(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf-8', (err, data) => {
      if (err) {
        reject(err);
        return;
      }
      const lines = data.split('\n');
      const result = {};
      for (let i = 1; i < lines.length; i += 1) {
        if (lines[i] !== '') {
          const columns = lines[i].split(',');
          if (!result[columns[3]]) result[columns[3]] = [];
          result[columns[3]].push(columns[0]);
        }
      }
      resolve(result);
    });
  });
}

export { readDatabase };
export default readDatabase;
