const expenses = [
  { amount: 25, category: "طعام", description: "وجبة" },
  { amount: 10, category: "مواصلات", description: "حافلة" },
  { amount: 15, category: "طعام", description: "فاكهة" }
];

function summarize(items) {
  return items.reduce((result, expense) => {
    if (!Number.isFinite(expense.amount) || expense.amount < 0) {
      throw new Error("يجب أن يكون المبلغ رقمًا غير سالب");
    }
    result.total += expense.amount;
    result.byCategory[expense.category] =
      (result.byCategory[expense.category] || 0) + expense.amount;
    return result;
  }, { total: 0, byCategory: {} });
}

console.log(summarize(expenses));
