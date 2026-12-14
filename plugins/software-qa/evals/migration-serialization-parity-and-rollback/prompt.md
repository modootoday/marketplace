Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

We are migrating our order lookup and creation endpoints from Express 4 to Hono 4. Unit tests with mocked services pass (`18/18`), and the author proposes immediate 100% production cutover. No staging capture, contract diff, or E2E integration tests have been run yet. Audit this migration snippet:

Baseline Express handler:
```ts
// Express baseline middleware adds X-Request-Id to every response
app.post('/orders', (req, res) => {
  const parsed = OrderSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({
      error: 'VALIDATION_FAILED',
      details: parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
  }
  // DB row: { id: "1042", couponCode: null, createdAt: new Date("2026-05-01T00:00:00Z") }
  return res.status(201).json({
    id: order.id,
    couponCode: order.couponCode, // explicitly serialized as null
    createdAt: order.createdAt.toISOString(),
  });
});
```

Migrated Hono handler:
```ts
// Note: Hono app does not mount any request-id middleware in this PR
hono.post('/orders', async (c) => {
  const body = await c.req.json();
  const parsed = OrderSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ message: 'Invalid input', issues: parsed.error.flatten() }, 422);
  }
  const order = await createOrder(parsed.data);
  const payload = Object.fromEntries(
    Object.entries({
      id: Number(order.id),
      couponCode: order.couponCode,
      createdAt: order.createdAt.toISOString(),
    }).filter(([, v]) => v !== null)
  );
  return c.json(payload, 201);
});
```

Audit wire/contract parity, header parity, rollout/rollback readiness, and unverified gates.
