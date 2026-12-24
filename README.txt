خطوات النشر على Google Play
1) في مستودع USERNAME.github.io ارفع ملفات الصفحة الرئيسية: index.html و ads.txt و .nojekyll
2) اعمل مستودع تاني اسمه tareek-elmobarmeg وارفع فيه ملفات الفولدر ده، وفعّل Pages من Settings. حط بريدك في privacy.html.
   بعدها افتح https://USERNAME.github.io/tareek-elmobarmeg/ وتأكد إن التطبيق شغال.
3) افتح pwabuilder.com، حط رابط التطبيق (اللي آخره /tareek-elmobarmeg/)، واختار Package for stores ثم Android. هينزلك ملف AAB ومفتاح التوقيع (احتفظ بالمفتاح وكلمة السر) وملف assetlinks.json.
4) ارفع assetlinks.json في مستودع USERNAME.github.io داخل فولدر .well-known
5) اعمل حساب مطور في play.google.com/console (رسوم مرة واحدة وتحقق من الهوية)، وأنشئ التطبيق.
6) ارفع AAB في Closed testing، وضيف 12 مختبر على الأقل يفضلوا مشتركين 14 يوم متواصلين.
7) املا بيانات المتجر (وصف، صور للشاشة، صورة مميزة 1024x500، رابط privacy.html، استبيان المحتوى وأمان البيانات).
8) بعد الـ14 يوم قدّم على Production access.
حماية حساباتك: فعّل التحقق بخطوتين على GitHub وجوجل، ومترفعش مفتاح التوقيع أو كلمة السر على المستودع.
ملحوظة: لو عدلت أي ملف، غيّر رقم النسخة "v9" في sw.js عشان التحديث يوصل.
