const fs = require('fs');
const path = require('path');
const dbPath = path.resolve(__dirname, 'app.json');

if (!fs.existsSync(dbPath)) fs.writeFileSync(dbPath, JSON.stringify([]));

module.exports = {
  read: () => JSON.parse(fs.readFileSync(dbPath, 'utf8')),
  write: (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2)),
  add: (income) => {
    const data = module.exports.read();
    income.id = Date.now().toString();
    income.created_at = new Date().toISOString();
    data.push(income);
    module.exports.write(data);
  },
  getSummary: () => {
    const data = module.exports.read();
    const totalIncome = data.reduce((sum, item) => sum + parseFloat(item.amount), 0);
    const taxOwed = totalIncome * 0.25; 
    const setAside = totalIncome - taxOwed;
    
    return {
      totalIncome,
      taxOwed,
      setAside,
      records: data.reverse()
    };
  }
};
