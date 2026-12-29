# MaxHRM v4.24 · Shared Audit & Owner Rollback

## خطوات التفعيل
1. **للمزامنة الثنائية وسجل التعديلات والتراجع (مرة واحدة على Supabase)**:
   شغّل ملف `sql/maxhrm_shared_audit_rollback.sql` في **Supabase → SQL Editor** (إضافي 100% ولا يلمس أي Policy أو RPC خاصة بـ `HRMgr`).
2. **لرفع التطبيق على GitHub (`hosammagdy-cyber/Max-HRM`)**:
   ارفع `index.html` و`sw.js` و`version.json` فقط (ولا ترفع مجلد `sql/` على GitHub).
