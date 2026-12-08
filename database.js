// In-memory storage for Vercel compatibility
let memoryDB = [];

module.exports = {
  read: () => memoryDB,
  write: (data) => { memoryDB = data; },
  add: (income) => {
    income.id = Date.now().toString();
    income.created_at = new Date().toISOString();
    memoryDB.push(income);
  },
  getSummary: () => {
    const data = memoryDB;
    const totalIncome = data.reduce((sum, item) => sum + parseFloat(item.amount), 0);
    const taxOwed = totalIncome * 0.25; 
    const setAside = totalIncome - taxOwed;
    
    return {
      totalIncome,
      taxOwed,
      setAside,
      records: data.slice().reverse() // Reverse a copy to avoid mutating
    };
  }
};
