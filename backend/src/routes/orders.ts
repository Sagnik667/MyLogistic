import { Router } from 'express';
import { db, schema } from '../db/index';
import { eq, desc } from 'drizzle-orm';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/orders
router.get('/', authenticateToken, async (req, res) => {
  try {
    const user = req.user!;
    let orderList = await db.query.orders.findMany({
      orderBy: [desc(schema.orders.id)],
    });

    if (user.role === 'CUSTOMER') {
      const customer = await db.query.customers.findFirst({
        where: eq(schema.customers.userId, user.id),
      });
      if (customer) {
        orderList = orderList.filter(o => o.customerId === customer.id);
      } else {
        orderList = [];
      }
    }

    const customers = await db.query.customers.findMany();
    const warehouses = await db.query.warehouses.findMany();

    const result = orderList.map(o => {
      const cust = customers.find(c => c.id === o.customerId);
      const wh = warehouses.find(w => w.id === o.warehouseId);
      return {
        ...o,
        customerName: cust ? cust.name : 'N/A',
        companyName: cust ? cust.companyName : 'N/A',
        warehouseCity: wh ? wh.city : 'N/A',
      };
    });

    return res.json({ orders: result });
  } catch (err: any) {
    console.error('Orders fetch error:', err);
    return res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

export default router;
