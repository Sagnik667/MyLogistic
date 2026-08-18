import { Router } from 'express';
import { db, schema } from '../db/index';
import { eq } from 'drizzle-orm';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = Router();

// GET /api/inventory (ADMIN, MANUFACTURER, WAREHOUSE only)
router.get('/', authenticateToken, authorizeRoles('ADMIN', 'MANUFACTURER', 'WAREHOUSE'), async (req, res) => {
  try {
    const invList = await db.query.inventory.findMany();
    const productList = await db.query.products.findMany();
    const warehouseList = await db.query.warehouses.findMany();

    const items = invList.map(item => {
      const prod = productList.find(p => p.id === item.productId);
      const wh = warehouseList.find(w => w.id === item.warehouseId);
      return {
        ...item,
        productName: prod ? prod.name : 'Unknown Product',
        productSku: prod ? prod.sku : 'N/A',
        warehouseName: wh ? wh.name : 'Unknown Warehouse',
        warehouseCity: wh ? wh.city : 'N/A',
        isSafetyBreached: item.quantity <= item.safetyStockLevel,
      };
    });

    return res.json({ inventory: items });
  } catch (err: any) {
    console.error('Inventory fetch error:', err);
    return res.status(500).json({ error: 'Failed to fetch inventory' });
  }
});

// PATCH /api/inventory/:id
router.patch('/:id', authenticateToken, authorizeRoles('ADMIN', 'WAREHOUSE'), async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { quantity } = req.body;

    await db.update(schema.inventory)
      .set({ quantity, updatedAt: new Date() })
      .where(eq(schema.inventory.id, id));

    return res.json({ message: 'Inventory updated successfully' });
  } catch (err: any) {
    console.error('Inventory update error:', err);
    return res.status(500).json({ error: 'Failed to update inventory' });
  }
});

export default router;
