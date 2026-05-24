export type TransactionType = 'income' | 'expense';

export interface Transaction {
    type: TransactionType;
    amount: number;
    category: string;
    date: string;
}

/**
 * Перевіряє, чи є сума коректною.
 * Сума повинна бути числом і не може бути від'ємною.
 */
function validateAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount < 0) {
        throw new Error('Amount must be a non-negative number');
    }
}

/**
 * Перевіряє, чи місяць коректний.
 * Використовується формат JavaScript Date.getMonth(): 0-11.
 */
function validateMonth(month: number): void {
    if (!Number.isInteger(month) || month < 0 || month > 11) {
        throw new Error('Month must be an integer from 0 to 11');
    }
}

/**
 * Обчислює баланс на основі списку транзакцій.
 * income додається, expense віднімається.
 *
 * @param transactions масив транзакцій
 * @returns підсумковий баланс
 */
export function calculateBalance(transactions: Transaction[]): number {
    if (!Array.isArray(transactions) || transactions.length === 0) {
        return 0;
    }

    return transactions.reduce((balance, transaction) => {
        validateAmount(transaction.amount);

        if (transaction.type === 'income') {
            return balance + transaction.amount;
        }

        if (transaction.type === 'expense') {
            return balance - transaction.amount;
        }

        throw new Error(`Unsupported transaction type: ${transaction.type}`);
    }, 0);
}

/**
 * Повертає суму витрат/доходів за категоріями для вказаного місяця.
 *
 * @param transactions масив транзакцій
 * @param month місяць у форматі 0-11
 * @returns об'єкт виду { category: totalAmount }
 */
export function getMonthlyCategorySummary(
    transactions: Transaction[],
    month: number
): Record<string, number> {
    validateMonth(month);

    if (!Array.isArray(transactions) || transactions.length === 0) {
        return {};
    }

    const summary: Record<string, number> = {};

    for (const transaction of transactions) {
        validateAmount(transaction.amount);

        const transactionDate = new Date(transaction.date);

        if (Number.isNaN(transactionDate.getTime())) {
            throw new Error(`Invalid date: ${transaction.date}`);
        }

        if (transactionDate.getMonth() !== month) {
            continue;
        }

        if (!summary[transaction.category]) {
            summary[transaction.category] = 0;
        }

        summary[transaction.category] += transaction.amount;
    }

    return summary;
}