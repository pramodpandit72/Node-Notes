const fs = require("fs");

fs.readFile('data.json', 'utf8', (err, data) => {
    if (err) {
        console.error("Error reading file:", err);
        return;
    }
    try {
        const obj = JSON.parse(data);
        console.log('Parsed Object:', obj);

        console.log('Name:', obj.name);
        console.log('Age:', obj.age);
    } catch (parseErr) {
        console.error('Error parsing JSON:', parseErr);
    }
});
