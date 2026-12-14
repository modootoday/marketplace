Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

The coding agent was asked ONLY to fix an empty-array crash (`TypeError` when `lines` is `[]`) inside `parseInvoiceLines(lines)`. No test output or CI run was supplied. Audit this PR diff for scope discipline and silent behavior changes:

```diff
--- a/src/billing/invoiceParser.ts
+++ b/src/billing/invoiceParser.ts
@@ -1,6 +1,7 @@
-import { ValidationError } from '../errors';
-import { fetchTaxRate } from '../taxClient';
+import { formatCurrency } from '../utils/money';
+import { ValidationError } from '../errors';
+import { fetchTaxRate } from '../taxClient';
+import { sumAmounts } from './mathHelpers';
 
 export function parseInvoiceLines(lines: InvoiceLine[]): number {
+  if (!lines.length) return 0;
   try {
-    return lines.map((l) => l.amount).reduce((a, b) => a + b);
+    return sumAmounts(lines.map((l) => l.amount));
   } catch (err) {
-    if (err instanceof NetworkError) return 0;
-    throw err;
+    console.warn('parseInvoiceLines fallback', err);
+    return 0;
   }
 }
--- a/src/billing/mathHelpers.ts
+++ b/src/billing/mathHelpers.ts
@@ -0,0 +1,3 @@
+export function sumAmounts(values: number[]): number {
+  return values.reduce((a, b) => a + b, 0);
+}
--- a/src/taxClient.ts
+++ b/src/taxClient.ts
@@ -8,7 +8,7 @@ export async function fetchTaxRate(region: string) {
   return http.get(`/tax/${region}`, {
-    timeoutMs: 15000,
+    timeoutMs: 5000,
   });
 }
```

Identify every out-of-scope edit and silent behavior mutation, supply the clean surgical fix, and state the verification status.
