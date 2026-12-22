مشروع محلّل المصروفات
======================

الهدف: تدريب أساسيات المتغيرات، القوائم، الشروط، التكرار، الدوال، والتحقق من المدخلات.

المطلوب
-------
1. سجل كل مصروف ككائن يحتوي amount وcategory وdescription.
2. ارفض المبلغ غير الرقمي أو الأقل من صفر.
3. اكتب دالة تضيف مصروفًا صحيحًا إلى القائمة.
4. احسب الإجمالي العام وإجمالي كل فئة.
5. اختبر قائمة فارغة، مبلغًا سالبًا، وفئات متعددة.

مثال JavaScript للتجربة في وحدة تحكم المتصفح أو Node.js:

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

تطويرات
--------
- اطلب البيانات من المستخدم بدل كتابتها داخل القائمة.
- احفظ البيانات محليًا، ثم أضف حذف مصروف وتقريرًا شهريًا.
- لا تستخدم هذا المثال لتخزين بيانات مالية حقيقية؛ إنه تمرين تعليمي.
