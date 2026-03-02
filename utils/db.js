// Database helper functions

const TABLES = {
    ORDERS: 'lunch_orders',
    LIMITS: 'daily_limits',
    MENUS: 'daily_menus',
    CHECKINS: 'daily_checkins',
    EXPENSES: 'daily_expenses'
};

async function createOrder(orderData) {
    try {
        return await trickleCreateObject(TABLES.ORDERS, orderData);
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
}

async function updateOrder(orderId, orderData) {
    try {
        return await trickleUpdateObject(TABLES.ORDERS, orderId, orderData);
    } catch (error) {
        console.error('Error updating order:', error);
        throw error;
    }
}

async function deleteOrder(orderId) {
    try {
        return await trickleDeleteObject(TABLES.ORDERS, orderId);
    } catch (error) {
        console.error('Error deleting order:', error);
        throw error;
    }
}

async function getOrdersByName(name) {
    try {
        // Fetch all and filter client side
        const result = await trickleListObjects(TABLES.ORDERS, 500, true);
        // Fuzzy match or exact? Let's do exact for now to avoid too much noise, or includes? 
        // User said "Input name to query", let's assume exact or partial. 
        // Let's use partial match for better UX.
        return result.items.filter(item => item.objectData.customer_name.includes(name));
    } catch (error) {
        console.error('Error fetching orders:', error);
        throw error;
    }
}

async function getAllOrders(limit = 1000) {
     try {
        const result = await trickleListObjects(TABLES.ORDERS, limit, true);
        return result.items;
    } catch (error) {
        console.error('Error fetching all orders:', error);
        throw error;
    }
}

async function getDailyLimits() {
    try {
        const result = await trickleListObjects(TABLES.LIMITS, 100, true);
        return result.items;
    } catch (error) {
        console.error('Error fetching limits:', error);
        throw error;
    }
}

async function setDailyLimit(date, limitCount) {
    // Check if limit exists for this date
    const limits = await getDailyLimits();
    const existing = limits.find(l => l.objectData.date === date);

    if (existing) {
        return await trickleUpdateObject(TABLES.LIMITS, existing.objectId, { date, limit_count: parseInt(limitCount) });
    } else {
        return await trickleCreateObject(TABLES.LIMITS, { date, limit_count: parseInt(limitCount) });
    }
}

async function getDailyMenus() {
    try {
        const result = await trickleListObjects(TABLES.MENUS, 100, true);
        return result.items;
    } catch (error) {
        console.error('Error fetching menus:', error);
        throw error;
    }
}

async function setDailyMenu(date, description) {
    const menus = await getDailyMenus();
    const existing = menus.find(m => m.objectData.date === date);

    if (existing) {
        return await trickleUpdateObject(TABLES.MENUS, existing.objectId, { date, menu_description: description });
    } else {
        return await trickleCreateObject(TABLES.MENUS, { date, menu_description: description });
    }
}

async function getCheckinsByDate(date) {
    try {
        // Since we cannot query by field directly efficiently without indexing (which we assume isn't there or using simple list)
        // We list a reasonable amount. For a real app, we'd want a better query.
        const result = await trickleListObjects(TABLES.CHECKINS, 1000, true);
        return result.items.filter(item => item.objectData.date === date);
    } catch (error) {
        console.error('Error fetching checkins:', error);
        return [];
    }
}

async function toggleCheckin(date, orderId, isEaten) {
    try {
        const checkins = await getCheckinsByDate(date);
        const existing = checkins.find(c => c.objectData.order_id === orderId);

        if (existing) {
            return await trickleUpdateObject(TABLES.CHECKINS, existing.objectId, {
                date,
                order_id: orderId,
                is_eaten: isEaten
            });
        } else {
            return await trickleCreateObject(TABLES.CHECKINS, {
                date,
                order_id: orderId,
                is_eaten: isEaten
            });
        }
    } catch (error) {
        console.error('Error toggling checkin:', error);
        throw error;
    }
}

async function getAllExpenses(limit = 1000) {
    try {
        const result = await trickleListObjects(TABLES.EXPENSES, limit, true);
        return result.items;
    } catch (error) {
        console.error('Error fetching expenses:', error);
        throw error;
    }
}

async function createExpense(expenseData) {
    try {
        return await trickleCreateObject(TABLES.EXPENSES, expenseData);
    } catch (error) {
        console.error('Error creating expense:', error);
        throw error;
    }
}

async function deleteExpense(expenseId) {
    try {
        return await trickleDeleteObject(TABLES.EXPENSES, expenseId);
    } catch (error) {
        console.error('Error deleting expense:', error);
        throw error;
    }
}