// --- Class 1: Expense (Entity) ---
class Expense {
    #date; #category; #amount; #note; // Private members

    constructor(d, c, a, n) {
        this.#date = d;
        this.#category = c;
        this.#amount = parseFloat(a);
        this.#note = n;
    }

    // Public Getters (Mimicking C++ getters)
    get data() {
        return {
            date: this.#date,
            category: this.#category,
            amount: this.#amount,
            note: this.#note
        };
    }
}

// --- Class 2: BudgetManager (Logic & Persistence) ---
class BudgetManager {
    #expenses = []; // STL Vector equivalent
    #budgetLimit = 5000;

    constructor() {
        this.loadData();
    }

    // Functional Requirement: Add Expense + Validation
    add(d, c, a, n) {
        if (a <= 0) throw new Error("Amount must be positive");
        if (!c) throw new Error("Category is required");

        const newExp = new Expense(d, c, a, n);
        this.#expenses.push(newExp);
        this.saveData();
        return newExp;
    }

    // Reports: Category-wise Total (STL Map equivalent)
    getCategoryTotals() {
        const totals = {}; // Using an object as a Map
        this.#expenses.forEach(e => {
            const { category, amount } = e.data;
            totals[category] = (totals[category] || 0) + amount;
        });
        return totals;
    }

    getTotalSpend() {
        return this.#expenses.reduce((sum, e) => sum + e.data.amount, 0);
    }

    getHistory() {
        return this.#expenses;
    }

    setLimit(val) {
        this.#budgetLimit = val;
        localStorage.setItem('budgetLimit', val);
    }

    getLimit() {
        return this.#budgetLimit;
    }

    // Persistence: File Handling equivalent (LocalStorage)
    saveData() {
        const plainData = this.#expenses.map(e => e.data);
        localStorage.setItem('expenseLedger', JSON.stringify(plainData));
    }

    loadData() {
        const stored = localStorage.getItem('expenseLedger');
        const limit = localStorage.getItem('budgetLimit');
        if (limit) this.#budgetLimit = parseFloat(limit);
        if (stored) {
            const data = JSON.parse(stored);
            this.#expenses = data.map(item => new Expense(item.date, item.category, item.amount, item.note));
        }
    }
}

// Global instance
const coach = new BudgetManager();