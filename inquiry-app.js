function InquiryApp() {
    const [name, setName] = React.useState('');
    const [orders, setOrders] = React.useState(null);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!name) return;

        setLoading(true);
        setError('');
        setOrders(null);

        try {
            const results = await getOrdersByName(name);
            // Sort by created date desc
            results.sort((a, b) => new Date(b.objectData.created_at) - new Date(a.objectData.created_at));
            setOrders(results);
            if (results.length === 0) {
                setError('找不到此姓名的訂單記錄');
            }
        } catch (err) {
            setError('查詢失敗，請稍後再試');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Header activePage="inquiry" />
            <main className="max-w-3xl mx-auto px-4 py-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">訂單查詢</h1>
                    <p className="text-gray-600">輸入姓名查詢您的訂餐記錄</p>
                </div>

                <div className="bg-white shadow rounded-lg p-6 mb-8">
                    <form onSubmit={handleSearch} className="flex gap-4">
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="請輸入訂購人姓名"
                            className="flex-1 rounded-md border-gray-300 border p-3 focus:ring-orange-500 focus:border-orange-500"
                            required
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-800 disabled:bg-gray-400 transition"
                        >
                            {loading ? '查詢中...' : '查詢'}
                        </button>
                    </form>
                    {error && <div className="mt-4 text-red-600 flex items-center"><div className="icon-circle-alert mr-2"></div>{error}</div>}
                </div>

                {orders && orders.length > 0 && (
                    <div className="space-y-4">
                        {orders.map((item) => {
                            const data = item.objectData;
                            return (
                                <div key={item.objectId} className="bg-white shadow rounded-lg p-6 border-l-4 border-orange-500">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <div className="text-sm text-gray-500 mb-1">
                                                訂單時間: {new Date(data.created_at).toLocaleString('zh-TW')}
                                            </div>
                                            <div className="font-bold text-lg">{data.customer_name}</div>
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            data.payment_status === '已付款' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {data.payment_status}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                                        <div>
                                            <span className="font-semibold block mb-1">訂購類型:</span>
                                            {data.order_type === 'monthly' ? '月票訂購' : '單日訂購'} 
                                            <span className="mx-2 text-gray-300">|</span>
                                            {data.dining_type === 'eat_in' ? '內用' : '外帶'}
                                        </div>
                                        <div>
                                            <span className="font-semibold block mb-1">總金額:</span>
                                            ${data.total_amount}
                                        </div>
                                        <div>
                                             <span className="font-semibold block mb-1">LinePay 時間:</span>
                                             {data.linepay_time || '-'}
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t">
                                        <span className="font-semibold block mb-2">訂購日期:</span>
                                        <div className="flex flex-wrap gap-2">
                                            {data.selected_dates && data.selected_dates.map(dateItem => {
                                                const [dateStr, type] = dateItem.split(':');
                                                const displayType = type ? (type === 'eat_in' ? '內用' : '外帶') : (data.dining_type === 'eat_in' ? '內用' : '外帶');
                                                return (
                                                    <span key={dateItem} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs flex items-center">
                                                        {dateStr}
                                                        <span className={`ml-1.5 px-1 rounded text-[10px] ${displayType === '內用' ? 'bg-orange-200 text-orange-800' : 'bg-gray-300 text-gray-700'}`}>
                                                            {displayType}
                                                        </span>
                                                    </span>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<InquiryApp />);