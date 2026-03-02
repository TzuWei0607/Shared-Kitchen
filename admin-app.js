function Login({ onLogin }) {
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password === '5283') {
            onLogin();
        } else {
            setError('密碼錯誤');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="rounded-full bg-orange-100 p-3">
                        <div className="icon-lock text-orange-600 text-3xl"></div>
                    </div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    後台管理登入
                </h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                密碼
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="text-red-600 text-sm flex items-center">
                                <div className="icon-circle-alert mr-1"></div>
                                {error}
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                            >
                                登入
                            </button>
                        </div>
                    </form>
                    <div className="mt-6">
                        <a href="index.html" className="flex items-center justify-center text-sm text-gray-500 hover:text-gray-900">
                            <div className="icon-arrow-left mr-1"></div>
                            回首頁
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

function EditOrderModal({ isOpen, onClose, order, date, onSave, onDelete }) {
    if (!isOpen || !order) return null;

    const [formData, setFormData] = React.useState({
        name: order.name || '',
        payment_status: order.status || '未付款',
        dining_type: order.dining_type || 'take_out',
        linepay_time: order.linepay_time || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(order.orderId, formData);
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md sm:w-full">
                    <form onSubmit={handleSubmit}>
                        <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                            <div className="mb-4">
                                <h3 className="text-lg leading-6 font-medium text-gray-900">
                                    編輯訂單 ({date})
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">訂單 ID: {order.orderId.slice(-6)}</p>
                            </div>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">姓名</label>
                                    <input 
                                        type="text" 
                                        name="name" 
                                        value={formData.name} 
                                        onChange={handleChange}
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">當日用餐方式</label>
                                    <select 
                                        name="dining_type" 
                                        value={formData.dining_type} 
                                        onChange={handleChange}
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                                    >
                                        <option value="take_out">外帶</option>
                                        <option value="eat_in">內用</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">付款狀態</label>
                                    <select 
                                        name="payment_status" 
                                        value={formData.payment_status} 
                                        onChange={handleChange}
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                                    >
                                        <option value="未付款">未付款</option>
                                        <option value="已付款">已付款</option>
                                    </select>
                                </div>

                                {formData.payment_status === '已付款' && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">LinePay 時間</label>
                                        <input 
                                            type="text" 
                                            name="linepay_time" 
                                            value={formData.linepay_time} 
                                            onChange={handleChange}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse justify-between">
                            <button 
                                type="submit" 
                                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                            >
                                儲存
                            </button>
                            <div className="flex gap-2 w-full sm:w-auto mt-3 sm:mt-0">
                                <button 
                                    type="button" 
                                    onClick={() => {
                                        if (confirm('確定要將此訂單從今日名單中移除嗎？此操作無法復原。')) {
                                            onDelete(order.orderId);
                                        }
                                    }}
                                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:w-auto sm:text-sm"
                                >
                                    刪除此日訂單
                                </button>
                                <button 
                                    type="button" 
                                    onClick={onClose}
                                    className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:w-auto sm:text-sm"
                                >
                                    取消
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

// Accounting Panel Component
function AccountingPanel({ orders }) {
    const [month, setMonth] = React.useState(formatDate(new Date()).substring(0, 7)); // YYYY-MM
    const [selectedDate, setSelectedDate] = React.useState(formatDate(new Date()));
    
    // Monthly Stats
    const [incomeStats, setIncomeStats] = React.useState({ total: 0, received: 0, unpaid: 0 });
    const [costStats, setCostStats] = React.useState({ total: 0 });
    
    // Daily Expense Input
    const [expenseForm, setExpenseForm] = React.useState({
        item_name: '',
        amount: '',
        purchaser: ''
    });
    
    // Data
    const [allExpenses, setAllExpenses] = React.useState([]);
    const [dailyExpenses, setDailyExpenses] = React.useState([]);
    const [loadingExpenses, setLoadingExpenses] = React.useState(false);

    React.useEffect(() => {
        loadExpenses();
    }, []);

    React.useEffect(() => {
        calculateStats();
        filterDailyExpenses();
    }, [orders, month, allExpenses, selectedDate]);

    const loadExpenses = async () => {
        setLoadingExpenses(true);
        try {
            const expenses = await getAllExpenses();
            setAllExpenses(expenses);
        } catch (e) {
            console.error("Failed to load expenses", e);
        } finally {
            setLoadingExpenses(false);
        }
    };

    const filterDailyExpenses = () => {
        const daily = allExpenses.filter(e => e.objectData.date === selectedDate);
        setDailyExpenses(daily);
    };

    const calculateStats = () => {
        // 1. Calculate Income (Monthly)
        let totalIncome = 0;
        let receivedIncome = 0;
        let unpaidIncome = 0;

        orders.forEach(order => {
            const data = order.objectData;
            if (data.selected_dates) {
                data.selected_dates.forEach(dateItem => {
                    const [dateStr] = dateItem.split(':');
                    if (dateStr.startsWith(month)) {
                        totalIncome += 200;
                        if (data.payment_status === '已付款') {
                            receivedIncome += 200;
                        } else {
                            unpaidIncome += 200;
                        }
                    }
                });
            }
        });

        // 2. Calculate Cost (Monthly)
        let totalCost = 0;
        allExpenses.forEach(exp => {
            if (exp.objectData.date && exp.objectData.date.startsWith(month)) {
                totalCost += (Number(exp.objectData.amount) || 0);
            }
        });

        setIncomeStats({ total: totalIncome, received: receivedIncome, unpaid: unpaidIncome });
        setCostStats({ total: totalCost });
    };

    const handleExpenseSubmit = async (e) => {
        e.preventDefault();
        if (!expenseForm.item_name || !expenseForm.amount) return;

        try {
            const newExpense = {
                date: selectedDate,
                item_name: expenseForm.item_name,
                amount: Number(expenseForm.amount),
                purchaser: expenseForm.purchaser
            };
            await createExpense(newExpense);
            setExpenseForm({ item_name: '', amount: '', purchaser: '' });
            await loadExpenses();
            alert('成本項目新增成功');
        } catch (error) {
            alert('新增失敗: ' + error.message);
        }
    };

    const handleDeleteExpense = async (id) => {
        if (!confirm('確定要刪除此筆支出嗎？')) return;
        try {
            await deleteExpense(id);
            await loadExpenses();
        } catch (error) {
            alert('刪除失敗');
        }
    };

    // Calculate Daily Profit for the selected date
    const dailyIncome = React.useMemo(() => {
        let income = 0;
        orders.forEach(order => {
            const data = order.objectData;
            if (data.selected_dates) {
                data.selected_dates.forEach(dateItem => {
                    const [dateStr] = dateItem.split(':');
                    if (dateStr === selectedDate) {
                        income += 200;
                    }
                });
            }
        });
        return income;
    }, [orders, selectedDate]);

    const dailyCost = React.useMemo(() => {
        return dailyExpenses.reduce((sum, item) => sum + (Number(item.objectData.amount) || 0), 0);
    }, [dailyExpenses]);

    const dailyProfit = dailyIncome - dailyCost;
    const monthlyProfit = incomeStats.total - costStats.total;

    return (
        <div className="space-y-8 animate-fade-in">
             <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center">
                        <div className="icon-calculator mr-2 text-indigo-600"></div>
                        帳務計算 ({month})
                    </h2>
                    <input 
                        type="month" 
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                </div>

                {/* Monthly Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Income Card */}
                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="text-blue-600 text-sm font-bold uppercase tracking-wider mb-1 flex items-center">
                                <div className="icon-trending-up mr-1"></div> 總收入 (Income)
                            </div>
                            <div className="text-3xl font-bold text-gray-900">${incomeStats.total.toLocaleString()}</div>
                            <div className="mt-2 text-xs flex justify-between">
                                <span className="text-green-600">實收: ${incomeStats.received.toLocaleString()}</span>
                                <span className="text-red-500">未收: ${incomeStats.unpaid.toLocaleString()}</span>
                            </div>
                        </div>
                        <div className="absolute right-0 bottom-0 icon-banknote text-blue-100 text-8xl -mr-4 -mb-4 transform rotate-12"></div>
                    </div>

                    {/* Cost Card */}
                    <div className="bg-red-50 p-6 rounded-xl border border-red-100 relative overflow-hidden">
                         <div className="relative z-10">
                            <div className="text-red-600 text-sm font-bold uppercase tracking-wider mb-1 flex items-center">
                                <div className="icon-shopping-cart mr-1"></div> 總成本 (Cost)
                            </div>
                            <div className="text-3xl font-bold text-gray-900">${costStats.total.toLocaleString()}</div>
                            <div className="mt-2 text-xs text-red-400">
                                包含食材採買、雜支等
                            </div>
                        </div>
                        <div className="absolute right-0 bottom-0 icon-receipt text-red-100 text-8xl -mr-4 -mb-4 transform rotate-12"></div>
                    </div>

                    {/* Profit Card */}
                    <div className="bg-green-50 p-6 rounded-xl border border-green-100 relative overflow-hidden">
                         <div className="relative z-10">
                            <div className="text-green-600 text-sm font-bold uppercase tracking-wider mb-1 flex items-center">
                                <div className="icon-piggy-bank mr-1"></div> 淨利分潤 (Profit)
                            </div>
                            <div className={`text-3xl font-bold ${monthlyProfit >= 0 ? 'text-gray-900' : 'text-red-600'}`}>
                                ${monthlyProfit.toLocaleString()}
                            </div>
                            <div className="mt-2 text-xs text-green-500">
                                總收入 - 總成本
                            </div>
                        </div>
                        <div className="absolute right-0 bottom-0 icon-coins text-green-100 text-8xl -mr-4 -mb-4 transform rotate-12"></div>
                    </div>
                </div>

                {/* Daily Cost Management */}
                <div className="border-t border-gray-200 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-700 flex items-center mb-4 md:mb-0">
                            <div className="icon-calendar-check mr-2 text-gray-500"></div>
                            每日收支明細與成本登錄
                        </h3>
                        <input 
                            type="date" 
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left: Daily Summary & Cost Input */}
                        <div className="lg:col-span-1 space-y-6">
                            {/* Daily Summary Box */}
                            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                <h4 className="text-sm font-bold text-gray-500 uppercase mb-3 text-center">{selectedDate} 收支概況</h4>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-gray-600">當日收入</span>
                                    <span className="font-bold text-blue-600">+${dailyIncome}</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-gray-600">當日成本</span>
                                    <span className="font-bold text-red-600">-${dailyCost}</span>
                                </div>
                                <div className="border-t border-gray-300 my-2 pt-2 flex justify-between items-center">
                                    <span className="text-gray-800 font-bold">當日淨利</span>
                                    <span className={`font-bold text-lg ${dailyProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        ${dailyProfit}
                                    </span>
                                </div>
                            </div>

                            {/* Add Expense Form */}
                            <div className="bg-white rounded-lg border border-indigo-100 shadow-sm p-5">
                                <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                                    <div className="icon-plus-circle mr-2 text-indigo-500"></div>
                                    新增支出項目
                                </h4>
                                <form onSubmit={handleExpenseSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">採買項目</label>
                                        <input 
                                            type="text" 
                                            required
                                            className="w-full border-gray-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                            placeholder="例如：豬肉、青菜"
                                            value={expenseForm.item_name}
                                            onChange={(e) => setExpenseForm({...expenseForm, item_name: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">金額</label>
                                        <input 
                                            type="number" 
                                            required
                                            min="0"
                                            className="w-full border-gray-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                            placeholder="0"
                                            value={expenseForm.amount}
                                            onChange={(e) => setExpenseForm({...expenseForm, amount: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">採買人 (選填)</label>
                                        <input 
                                            type="text" 
                                            className="w-full border-gray-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                            placeholder="姓名"
                                            value={expenseForm.purchaser}
                                            onChange={(e) => setExpenseForm({...expenseForm, purchaser: e.target.value})}
                                        />
                                    </div>
                                    <button 
                                        type="submit" 
                                        disabled={loadingExpenses}
                                        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition text-sm font-medium flex justify-center"
                                    >
                                        {loadingExpenses ? '處理中...' : '新增支出'}
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Right: Daily Cost List */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
                                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                                    <h4 className="font-bold text-gray-700 text-sm">支出列表 ({selectedDate})</h4>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-white">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">項目</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">金額</th>
                                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">採買人</th>
                                                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">操作</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {dailyExpenses.length === 0 ? (
                                                <tr>
                                                    <td colSpan="4" className="px-4 py-8 text-center text-sm text-gray-500 italic">
                                                        本日尚無支出紀錄
                                                    </td>
                                                </tr>
                                            ) : (
                                                dailyExpenses.map((exp) => (
                                                    <tr key={exp.objectId} className="hover:bg-gray-50">
                                                        <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                                                            {exp.objectData.item_name}
                                                        </td>
                                                        <td className="px-4 py-3 text-sm text-red-600 font-bold">
                                                            ${exp.objectData.amount}
                                                        </td>
                                                        <td className="px-4 py-3 text-sm text-gray-500">
                                                            {exp.objectData.purchaser || '-'}
                                                        </td>
                                                        <td className="px-4 py-3 text-right text-sm font-medium">
                                                            <button 
                                                                onClick={() => handleDeleteExpense(exp.objectId)}
                                                                className="text-red-500 hover:text-red-700"
                                                                title="刪除"
                                                            >
                                                                <div className="icon-trash-2"></div>
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                        {dailyExpenses.length > 0 && (
                                            <tfoot className="bg-gray-50">
                                                <tr>
                                                    <td className="px-4 py-3 text-sm font-bold text-gray-900">總計</td>
                                                    <td className="px-4 py-3 text-sm font-bold text-red-600">${dailyCost}</td>
                                                    <td colSpan="2"></td>
                                                </tr>
                                            </tfoot>
                                        )}
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Order Management Component (Refactored)
function OrderManagement({ 
    stats, limitInput, setLimitInput, menuInput, setMenuInput, 
    handleLimitUpdate, handleMenuUpdate, 
    viewDate, setViewDate, viewDateOrders, viewDateStats, viewMonthStats, viewDateCheckins,
    handleCheckinToggle, handleEditOrder, handlePaymentStatusToggle,
    monthDailyStats
}) {
    // Filter stats for "Upcoming" (today or future)
    const today = new Date().toISOString().split('T')[0];
    const upcomingStats = monthDailyStats.filter(stat => stat.date >= today);

    return (
        <div className="space-y-8 animate-fade-in">
             {/* Meal Management Section (Menu Description) */}
             <section className="bg-white shadow rounded-lg overflow-hidden">
                 <div className="px-6 py-4 border-b border-gray-200 bg-orange-50">
                    <h2 className="text-lg font-bold text-orange-800 flex items-center">
                        <div className="icon-chef-hat mr-2"></div>
                        本週餐點管理
                    </h2>
                </div>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">日期</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">餐點內容</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {stats.slice(0, 3).map((stat) => (
                            <tr key={stat.date}>
                                <td className="px-6 py-4 text-sm font-medium text-gray-900 align-top">
                                    {stat.displayDate}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500 align-top">
                                    <textarea
                                        className="w-full border rounded px-2 py-1 text-sm h-16 focus:ring-orange-500 focus:border-orange-500"
                                        placeholder="輸入餐點介紹..."
                                        defaultValue={stat.menu}
                                        onChange={(e) => setMenuInput({...menuInput, [stat.date]: e.target.value})}
                                    ></textarea>
                                </td>
                                <td className="px-6 py-4 text-right text-sm text-gray-500 align-top">
                                    <button 
                                        onClick={() => handleMenuUpdate(stat.date)}
                                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-xs"
                                    >
                                        更新
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* Upcoming Meal Statistics & Limits */}
            <section className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
                 <div className="px-6 py-4 border-b border-gray-200 bg-blue-50 flex flex-col md:flex-row justify-between md:items-center">
                    <h2 className="text-lg font-bold text-blue-800 flex items-center mb-2 md:mb-0">
                        <div className="icon-calendar-clock mr-2"></div>
                        {viewDate.substring(0, 7)} 待出餐場次統計 (未過期)
                    </h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">日期</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">餐點數量 (上限)</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">已訂購人數</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">剩餘數量</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">總金額</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {upcomingStats.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">
                                        無待出餐場次
                                    </td>
                                </tr>
                            ) : (
                                upcomingStats.map((stat) => {
                                    const limit = stat.limit !== undefined ? stat.limit : '';
                                    // Use user input for live preview if available, otherwise use stored limit
                                    const currentLimit = limitInput[stat.date] !== undefined ? limitInput[stat.date] : limit;
                                    const parsedLimit = currentLimit === '' ? Infinity : parseInt(currentLimit);
                                    
                                    const remaining = parsedLimit === Infinity ? '無上限' : (parsedLimit - stat.count);
                                    const isModified = limitInput[stat.date] !== undefined && limitInput[stat.date] != limit;
                                    
                                    return (
                                        <tr key={stat.date} className={stat.date === viewDate ? 'bg-orange-50' : 'hover:bg-gray-50'}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {stat.date}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                <div className="flex items-center space-x-2">
                                                    <input 
                                                        type="number" 
                                                        className="w-24 border rounded px-2 py-1 text-sm focus:ring-blue-500 focus:border-blue-500"
                                                        placeholder={limit === '' ? '無' : limit}
                                                        value={limitInput[stat.date] !== undefined ? limitInput[stat.date] : (limit === '' ? '' : limit)}
                                                        onChange={(e) => setLimitInput({...limitInput, [stat.date]: e.target.value})}
                                                    />
                                                    {isModified && (
                                                        <button 
                                                            onClick={() => handleLimitUpdate(stat.date)}
                                                            className="text-blue-600 hover:text-blue-900 text-xs font-bold px-2 py-1 bg-blue-50 rounded"
                                                        >
                                                            儲存
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">
                                                {stat.count} 人
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                                    remaining === '無上限' ? 'bg-green-100 text-green-800' : 
                                                    remaining <= 0 ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                                                }`}>
                                                    {remaining}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-700">
                                                ${stat.amount}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                {stat.date !== viewDate && (
                                                    <button 
                                                        onClick={() => setViewDate(stat.date)}
                                                        className="text-orange-600 hover:text-orange-900 flex items-center justify-end w-full"
                                                    >
                                                        <div className="icon-list mr-1"></div>
                                                        查看詳情
                                                    </button>
                                                )}
                                                {stat.date === viewDate && (
                                                     <span className="text-gray-400 text-xs italic">
                                                        正在查看
                                                     </span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Today's Check-in & Management Section */}
            <section className="bg-white shadow rounded-lg overflow-hidden border-2 border-orange-200">
                 <div className="px-6 py-4 border-b border-gray-200 bg-orange-100 flex flex-col md:flex-row justify-between items-center gap-4">
                    <h2 className="text-xl font-bold text-orange-900 flex items-center">
                        <div className="icon-clipboard-check mr-2"></div>
                        每日訂購名單管理
                    </h2>
                    <div className="flex items-center space-x-3">
                        <input 
                            type="date" 
                            value={viewDate}
                            onChange={(e) => setViewDate(e.target.value)}
                            className="border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500"
                        />
                        <span className="bg-white text-orange-800 px-3 py-1 rounded-full text-sm font-bold shadow-sm whitespace-nowrap">
                            共 {viewDateOrders.length} 人
                        </span>
                    </div>
                </div>

                {viewDateOrders.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        {viewDate} 無訂單資料
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-orange-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-20">操作</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">已用餐</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">姓名</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">用餐方式</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">付款狀態</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {viewDateOrders.map((order) => {
                                    const isChecked = !!viewDateCheckins[order.orderId];
                                    return (
                                        <tr key={order.orderId} className={isChecked ? 'bg-green-50' : ''}>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <button 
                                                    onClick={() => handleEditOrder(order)}
                                                    className="text-gray-400 hover:text-orange-600 transition"
                                                    title="編輯/刪除"
                                                >
                                                    <div className="icon-pencil text-sm"></div>
                                                </button>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <label className="inline-flex items-center cursor-pointer">
                                                    <input 
                                                        type="checkbox" 
                                                        className="w-6 h-6 text-green-600 rounded border-gray-300 focus:ring-green-500"
                                                        checked={isChecked}
                                                        onChange={() => handleCheckinToggle(order.orderId, isChecked)}
                                                    />
                                                </label>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                <span className={isChecked ? 'line-through text-gray-400' : ''}>
                                                    {order.name}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {order.dining_type === 'eat_in' ? (
                                                    <span className="text-orange-600 bg-orange-50 px-2 py-1 rounded-full text-xs font-bold">內用</span>
                                                ) : (
                                                    <span className="text-gray-600 bg-gray-100 px-2 py-1 rounded-full text-xs">外帶</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <div className="flex items-center">
                                                    <label className="inline-flex items-center cursor-pointer mr-3" title="點擊切換付款狀態">
                                                        <input 
                                                            type="checkbox" 
                                                            className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                                                            checked={order.status === '已付款'}
                                                            onChange={() => handlePaymentStatusToggle(order.orderId, order.status)}
                                                        />
                                                    </label>
                                                    <div>
                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${order.status === '已付款' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                            {order.status}
                                                        </span>
                                                        {order.linepay_time && (
                                                            <div className="text-xs text-gray-400 mt-1">{order.linepay_time}</div>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
            
            {/* Full Monthly Statistics (Read-only) */}
            <section className="bg-white shadow rounded-lg overflow-hidden border border-gray-200 opacity-90">
                 <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex flex-col md:flex-row justify-between md:items-center">
                    <h2 className="text-lg font-bold text-gray-700 flex items-center mb-2 md:mb-0">
                        <div className="icon-list-ordered mr-2"></div>
                        當月完整每日統計列表
                    </h2>
                    <div className="flex items-center space-x-4 text-sm">
                        <div className="bg-white text-gray-700 px-3 py-1 rounded-full border border-gray-300 shadow-sm">
                            <span className="font-bold mr-1">當月總累計:</span>
                            <span className="font-bold text-orange-600">{viewMonthStats.count}</span> 份 / 
                            <span className="font-bold text-orange-600 ml-1">${viewMonthStats.amount}</span>
                        </div>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">日期</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">餐點上限</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">已訂購人數</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">總金額</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {monthDailyStats.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-4 text-center text-sm text-gray-500">無資料</td>
                                </tr>
                            ) : (
                                monthDailyStats.map((stat) => (
                                    <tr key={stat.date} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {stat.date}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {stat.limit !== undefined ? stat.limit : '無'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {stat.count} 人
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                            ${stat.amount}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                        {monthDailyStats.length > 0 && (
                            <tfoot className="bg-gray-50">
                                <tr>
                                    <td colSpan="2" className="px-6 py-3 text-right text-sm font-bold text-gray-900">當月總計</td>
                                    <td className="px-6 py-3 text-sm font-bold text-orange-600">{viewMonthStats.count} 人</td>
                                    <td className="px-6 py-3 text-sm font-bold text-orange-600">${viewMonthStats.amount}</td>
                                </tr>
                            </tfoot>
                        )}
                    </table>
                </div>
            </section>
        </div>
    );
}

function AdminDashboard({ onLogout }) {
    const [stats, setStats] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [allOrders, setAllOrders] = React.useState([]); // Store all orders for accounting
    const [activeTab, setActiveTab] = React.useState('orders'); // 'orders' | 'accounting'
    const [isAccountingUnlocked, setIsAccountingUnlocked] = React.useState(false);
    const [accountingPassword, setAccountingPassword] = React.useState('');
    const [accountingError, setAccountingError] = React.useState('');

    // State for OrderManagement
    const [limits, setLimits] = React.useState({});
    const [menus, setMenus] = React.useState({});
    const [limitInput, setLimitInput] = React.useState({});
    const [menuInput, setMenuInput] = React.useState({});
    
    // Modals & Views
    const [activeDate, setActiveDate] = React.useState(null);
    const [showDetailModal, setShowDetailModal] = React.useState(false);
    const [detailOrders, setDetailOrders] = React.useState([]);
    const [limitIdMap, setLimitIdMap] = React.useState({});

    const [viewDate, setViewDate] = React.useState(formatDate(new Date())); 
    const [viewDateOrders, setViewDateOrders] = React.useState([]);
    const [viewDateCheckins, setViewDateCheckins] = React.useState({}); 
    
    const [viewDateStats, setViewDateStats] = React.useState({ count: 0, amount: 0 });
    const [viewMonthStats, setViewMonthStats] = React.useState({ count: 0, amount: 0 });
    const [monthDailyStats, setMonthDailyStats] = React.useState([]);

    const [editingOrder, setEditingOrder] = React.useState(null);
    const [showEditModal, setShowEditModal] = React.useState(false);

    React.useEffect(() => {
        fetchData();
    }, [viewDate]); 

    const handleLimitUpdate = async (date) => {
        try {
            const val = limitInput[date];
            // If empty string, treat as delete/unset (maybe update to null or specific logic)
            // But user might want to clear limit. Let's assume input number.
            // If user clears input, val is ''.
            
            const newLimit = val === '' ? 0 : parseInt(val); // Or handle clear
            // Actually '0' is valid limit. If user wants 'no limit', maybe we need a specific way.
            // For now, if user clears it (empty string), we might want to remove the limit object or set to special value.
            // But previous code was `parseInt(val)`. 
            // If val is empty, parseInt is NaN.
            
            if (val === '') {
                 // Maybe delete? For simplicity, let's just alert.
                 // Or treat as no limit?
                 // Let's assume user inputs a number.
                 alert('請輸入數字');
                 return;
            }

            const objectId = limitIdMap[date];
            if (objectId) {
                await trickleUpdateObject('daily_limits', objectId, {
                    date: date,
                    limit_count: newLimit
                });
            } else {
                await trickleCreateObject('daily_limits', {
                    date: date,
                    limit_count: newLimit
                });
            }
            
            alert('份數上限更新成功');
            // Update local state to reflect saved state
            setLimitInput(prev => {
                const next = { ...prev };
                delete next[date]; // Remove from input state so it shows from fetched data (or we can keep it)
                return next;
            });
            fetchData();
        } catch (e) {
            console.error('Update limit error:', e);
            alert('更新失敗');
        }
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const ordersRes = await trickleListObjects('lunch_orders', 1000, true);
            const orders = ordersRes.items;
            setAllOrders(orders); // Save raw orders for accounting panel

            // Fetch limits first
            const limitsRes = await trickleListObjects('daily_limits', 100, true);
            const lMap = {};
            const lIdMap = {};
            limitsRes.items.forEach(item => {
                lMap[item.objectData.date] = item.objectData.limit_count;
                lIdMap[item.objectData.date] = item.objectId;
            });
            setLimitIdMap(lIdMap);
            setLimits(lMap);

            const allMenus = await getDailyMenus();
            const menuMap = {};
            allMenus.forEach(m => { menuMap[m.objectData.date] = m.objectData.menu_description; });
            setMenus(menuMap);

            // ... Process stats per date ...
            const dateStats = {};
            const upcomingDates = getAvailableDates(new Date(), 4);
            
            upcomingDates.forEach(d => {
                dateStats[d.dateStr] = {
                    date: d.dateStr,
                    displayDate: d.displayDate,
                    shortDate: d.shortDate,
                    count: 0,
                    totalAmount: 0,
                    orders: [],
                    limit: lMap[d.dateStr] || '無上限',
                    menu: menuMap[d.dateStr] || ''
                };
            });

            const currentViewOrders = [];
            let dCount = 0; let dAmount = 0;
            let mCount = 0; let mAmount = 0;
            const currentMonthPrefix = viewDate.substring(0, 7); 
            const monthDailyMap = {};

            // Initialize monthDailyMap with all valid dates in the month
            const datesInMonth = getDatesInMonth(currentMonthPrefix);
            datesInMonth.forEach(d => {
                monthDailyMap[d] = {
                    date: d,
                    count: 0,
                    amount: 0,
                    monthlyCount: 0,
                    dailyCount: 0,
                    limit: lMap[d] // Use fetched limit
                };
            });

            orders.forEach(order => {
                const data = order.objectData;
                if (data.selected_dates) {
                    data.selected_dates.forEach(dateItem => {
                        const [dateStr, dateType] = dateItem.split(':');
                        const actualDiningType = dateType || data.dining_type || 'take_out';

                        const orderInfo = {
                            orderId: order.objectId,
                            rawOrder: order,
                            name: data.customer_name,
                            phone: data.phone_number,
                            status: data.payment_status,
                            type: data.order_type,
                            dining_type: actualDiningType,
                            linepay_time: data.linepay_time
                        };

                        if (dateStats[dateStr]) {
                            dateStats[dateStr].count += 1;
                            dateStats[dateStr].totalAmount += 200; 
                            dateStats[dateStr].orders.push(orderInfo);
                        }

                        if (dateStr === viewDate) {
                            currentViewOrders.push(orderInfo);
                            dCount++;
                            dAmount += 200;
                        }

                        if (dateStr.startsWith(currentMonthPrefix)) {
                            mCount++;
                            mAmount += 200;

                            if (!monthDailyMap[dateStr]) {
                                monthDailyMap[dateStr] = { date: dateStr, count: 0, amount: 0, monthlyCount: 0, dailyCount: 0 };
                            }
                            monthDailyMap[dateStr].count += 1;
                            monthDailyMap[dateStr].amount += 200;

                            if (data.order_type === 'monthly') {
                                monthDailyMap[dateStr].monthlyCount += 1;
                            } else {
                                monthDailyMap[dateStr].dailyCount += 1;
                            }
                            
                            // Keep limit info
                            monthDailyMap[dateStr].limit = lMap[dateStr];
                        }
                    });
                }
            });

            const sortedMonthDailyStats = Object.values(monthDailyMap).sort((a, b) => a.date.localeCompare(b.date));
            setMonthDailyStats(sortedMonthDailyStats);

            setStats(Object.values(dateStats));
            setViewDateStats({ count: dCount, amount: dAmount });
            setViewMonthStats({ count: mCount, amount: mAmount });

            await loadCheckinsForDate(viewDate, currentViewOrders);

        } catch (error) {
            console.error(error);
            alert('載入資料失敗');
        } finally {
            setLoading(false);
        }
    };

    const loadCheckinsForDate = async (date, orders) => {
        setViewDateOrders(orders);
        try {
            const checkins = await getCheckinsByDate(date);
            const checkinMap = {};
            checkins.forEach(c => { checkinMap[c.objectData.order_id] = c.objectData.is_eaten; });
            setViewDateCheckins(checkinMap);
        } catch (e) { console.error("Failed to load checkins", e); }
    };

    const handleCheckinToggle = async (orderId, currentStatus) => {
        try {
            const newStatus = !currentStatus;
            setViewDateCheckins(prev => ({ ...prev, [orderId]: newStatus }));
            await toggleCheckin(viewDate, orderId, newStatus);
        } catch (e) {
            alert('更新狀態失敗，請重試');
            setViewDateCheckins(prev => ({ ...prev, [orderId]: currentStatus }));
        }
    };

    const handlePaymentStatusToggle = async (orderId, currentStatusText) => {
        const isPaid = currentStatusText === '已付款';
        const newStatus = isPaid ? '未付款' : '已付款';
        try {
            setViewDateOrders(prev => prev.map(o => {
                if (o.orderId === orderId) return { ...o, status: newStatus };
                return o;
            }));
            await updateOrder(orderId, { payment_status: newStatus });
            fetchData();
        } catch (e) {
            console.error(e);
            alert('更新付款狀態失敗');
            fetchData();
        }
    };

    const handleMenuUpdate = async (date) => {
        const val = menuInput[date];
        if (val === undefined) return;
        try { await setDailyMenu(date, val); alert('菜單更新成功'); fetchData(); } catch (e) { alert('更新失敗'); }
    };

    const handleSaveOrder = async (orderId, formData) => {
        try {
            const orderInfo = viewDateOrders.find(o => o.orderId === orderId);
            if (!orderInfo) return;
            const originalOrder = orderInfo.rawOrder;
            const originalData = originalOrder.objectData;
            const newSelectedDates = originalData.selected_dates.map(d => {
                const [dStr, dType] = d.split(':');
                if (dStr === viewDate) return `${dStr}:${formData.dining_type}`;
                return d;
            });
            const updateData = {
                customer_name: formData.name,
                payment_status: formData.payment_status,
                linepay_time: formData.linepay_time,
                selected_dates: newSelectedDates
            };
            await updateOrder(orderId, updateData);
            setShowEditModal(false); setEditingOrder(null); alert('訂單更新成功'); fetchData();
        } catch (e) { console.error(e); alert('更新訂單失敗'); }
    };

    const handleDeleteOrder = async (orderId) => {
        try {
            const orderInfo = viewDateOrders.find(o => o.orderId === orderId);
            if (!orderInfo) return;
            const originalOrder = orderInfo.rawOrder;
            const originalData = originalOrder.objectData;
            const newSelectedDates = originalData.selected_dates.filter(d => {
                const [dStr] = d.split(':');
                return dStr !== viewDate;
            });
            if (newSelectedDates.length === 0) await deleteOrder(orderId);
            else await updateOrder(orderId, { selected_dates: newSelectedDates });
            setShowEditModal(false); setEditingOrder(null); alert('已將訂單從今日名單中移除'); fetchData();
        } catch (e) { console.error(e); alert('刪除訂單失敗'); }
    };

    const handleEditOrder = (order) => { setEditingOrder(order); setShowEditModal(true); };

    const handleTabChange = (tab) => {
        if (tab === 'accounting' && !isAccountingUnlocked) {
            setActiveTab(tab);
        } else {
            setActiveTab(tab);
        }
    };

    const handleAccountingUnlock = (e) => {
        e.preventDefault();
        if (accountingPassword === '5283') {
            setIsAccountingUnlocked(true);
            setAccountingError('');
            setAccountingPassword('');
        } else {
            setAccountingError('密碼錯誤');
        }
    };

    const exportToExcel = () => {
        const rows = [];
        stats.forEach(stat => {
            if (stat.orders.length > 0) {
                stat.orders.forEach(order => {
                    rows.push({
                        '日期': stat.date,
                        '訂購人姓名': order.name,
                        '訂購類型': order.type === 'monthly' ? '月票' : '單日',
                        '用餐方式': order.dining_type === 'eat_in' ? '內用' : '外帶',
                        '付款狀態': order.status,
                        'LinePay 時間': order.linepay_time || '-',
                        '金額': 200
                    });
                });
            } else {
                 rows.push({
                    '日期': stat.date,
                    '訂購人姓名': '-',
                    '訂購類型': '-',
                    '用餐方式': '-',
                    '付款狀態': '-',
                    'LinePay 時間': '-',
                    '金額': 0
                });
            }
        });
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "訂單統計");
        XLSX.writeFile(wb, `共享午餐訂單統計_${new Date().toISOString().slice(0,10)}.xlsx`);
    };

    return (
        <div className="min-h-screen bg-gray-100 pb-20">
            <Header activePage="admin" />
            <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div className="flex items-center space-x-6">
                        <h1 className="text-2xl font-bold text-gray-900">管理後台</h1>
                        
                        <div className="flex bg-white p-1 rounded-lg border border-gray-200">
                            <button
                                onClick={() => handleTabChange('orders')}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'orders' ? 'bg-orange-100 text-orange-700' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                訂單管理
                            </button>
                            <button
                                onClick={() => handleTabChange('accounting')}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition ${activeTab === 'accounting' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                帳務計算
                            </button>
                        </div>
                    </div>

                    <div className="flex space-x-4">
                        {activeTab === 'orders' && (
                             <button onClick={exportToExcel} className="flex items-center text-sm bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700">
                                <div className="icon-file-spreadsheet mr-2"></div> 下載 Excel
                            </button>
                        )}
                        <button onClick={fetchData} className="flex items-center text-sm text-blue-600 hover:text-blue-800 bg-white px-3 py-2 rounded border">
                            <div className="icon-rotate-cw mr-2"></div> 重新整理
                        </button>
                        <button onClick={onLogout} className="flex items-center text-sm text-gray-600 hover:text-gray-800 bg-white px-3 py-2 rounded border">
                            <div className="icon-log-out mr-2"></div> 登出
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-12">載入中...</div>
                ) : (
                    <>
                        {activeTab === 'orders' && (
                            <OrderManagement 
                                stats={stats} 
                                limitInput={limitInput} setLimitInput={setLimitInput}
                                menuInput={menuInput} setMenuInput={setMenuInput}
                                handleLimitUpdate={handleLimitUpdate} handleMenuUpdate={handleMenuUpdate}
                                viewDate={viewDate} setViewDate={setViewDate}
                                viewDateOrders={viewDateOrders} viewDateCheckins={viewDateCheckins}
                                viewDateStats={viewDateStats} viewMonthStats={viewMonthStats}
                                monthDailyStats={monthDailyStats}
                                handleCheckinToggle={handleCheckinToggle}
                                handlePaymentStatusToggle={handlePaymentStatusToggle}
                                handleEditOrder={handleEditOrder}
                            />
                        )}

                        {activeTab === 'accounting' && (
                            !isAccountingUnlocked ? (
                                <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-lg shadow-md text-center">
                                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 mb-4">
                                        <div className="icon-lock text-indigo-600 text-xl"></div>
                                    </div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-4">請輸入密碼解鎖帳務功能</h3>
                                    <form onSubmit={handleAccountingUnlock}>
                                        <input
                                            type="password"
                                            value={accountingPassword}
                                            onChange={(e) => setAccountingPassword(e.target.value)}
                                            className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm mb-4"
                                            placeholder="請輸入密碼"
                                            autoFocus
                                        />
                                        {accountingError && <p className="text-red-500 text-sm mb-4">{accountingError}</p>}
                                        <button
                                            type="submit"
                                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                        >
                                            解鎖
                                        </button>
                                    </form>
                                </div>
                            ) : (
                                <AccountingPanel orders={allOrders} />
                            )
                        )}
                    </>
                )}
            </main>
            
            <EditOrderModal 
                isOpen={showEditModal} 
                onClose={() => setShowEditModal(false)} 
                order={editingOrder} 
                date={viewDate}
                onSave={handleSaveOrder}
                onDelete={handleDeleteOrder}
            />
        </div>
    );
}

function AdminApp() {
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);

    React.useEffect(() => {
        const auth = sessionStorage.getItem('admin_auth');
        if (auth === 'true') {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLogin = () => {
        setIsAuthenticated(true);
        sessionStorage.setItem('admin_auth', 'true');
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem('admin_auth');
    };

    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} />;
    }

    return <AdminDashboard onLogout={handleLogout} />;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminApp />);