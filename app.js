// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center p-8 bg-white rounded-lg shadow-md">
                <div className="icon-triangle-alert text-4xl text-red-500 mx-auto mb-4"></div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">發生了一些錯誤</h1>
                <p className="text-gray-600 mb-4">很抱歉，系統遇到意外狀況。請嘗試重新整理頁面。</p>
                <button
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition"
                >
                    重新整理
                </button>
            </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function SectionTitle({ number, title, icon }) {
    return (
        <div className="flex items-center mb-6">
            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-orange-600 text-white font-bold mr-3">
                {number}
            </div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
                {icon && <div className={`${icon} mr-2 text-orange-500`}></div>}
                {title}
            </h2>
        </div>
    );
}

function App() {
    const [orderType, setOrderType] = React.useState('daily'); // 'daily' or 'monthly'
    const [monthlyDiningType, setMonthlyDiningType] = React.useState('take_out'); // For monthly tab
    // selectedDates will be an object: { 'YYYY-MM-DD': 'take_out' | 'eat_in' }
    const [selectedDates, setSelectedDates] = React.useState({});
    const [monthlyDay, setMonthlyDay] = React.useState(''); // 1, 3, 5
    const [formData, setFormData] = React.useState({
        name: '',
        paymentStatus: 'unpaid',
        linepayTime: ''
    });
    const [loading, setLoading] = React.useState(false);
    const [status, setStatus] = React.useState({ type: '', message: '' });
    const [showSuccessModal, setShowSuccessModal] = React.useState(false);
    
    // Data states
    const [dateData, setDateData] = React.useState({}); // Map of dateStr -> { menu, limit, count, isFull }
    const [isDataLoaded, setIsDataLoaded] = React.useState(false);

    // Initial dates setup
    const availableDates = React.useMemo(() => getAvailableDates(new Date(), 6), []);
    // Group by month for Section 2
    const groupedDates = React.useMemo(() => groupDatesByMonth(availableDates), [availableDates]);
    // Get "Current Week" dates (Mon, Wed, Fri) for Section 1
    // Logic: Find the Mon, Wed, Fri of the current week relative to today
    const currentWeekDates = React.useMemo(() => {
        // Simplified: just take the next 3 available dates as "Featured" or "Upcoming"
        // Or strictly find this week's dates.
        // Let's filter availableDates to find those in the same week as "Today" (or next week if today is weekend)
        // For better UX, let's just show the first 3 "Upcoming" available dates.
        return availableDates.slice(0, 3);
    }, [availableDates]);

    const PRICE_PER_MEAL = 200;

    React.useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [menus, limits, orders] = await Promise.all([
                getDailyMenus(),
                getDailyLimits(),
                getAllOrders()
            ]);

            const map = {};
            
            // Initialize map for all available dates
            availableDates.forEach(d => {
                map[d.dateStr] = {
                    menu: '',
                    limit: Infinity,
                    count: 0,
                    isFull: false
                };
            });

            // Fill Menus
            menus.forEach(m => {
                if (map[m.objectData.date]) {
                    map[m.objectData.date].menu = m.objectData.menu_description;
                }
            });

            // Fill Limits
            limits.forEach(l => {
                if (map[l.objectData.date]) {
                    map[l.objectData.date].limit = l.objectData.limit_count || Infinity;
                }
            });

            // Calculate Counts
            orders.forEach(o => {
                const dates = o.objectData.selected_dates || [];
                dates.forEach(dateItem => {
                    // Handle both legacy "YYYY-MM-DD" and new "YYYY-MM-DD:type"
                    const dateStr = dateItem.split(':')[0];
                    if (map[dateStr]) {
                        map[dateStr].count += 1;
                    }
                });
            });

            // Determine Full Status
            Object.keys(map).forEach(key => {
                if (map[key].limit !== Infinity && map[key].count >= map[key].limit) {
                    map[key].isFull = true;
                }
            });

            setDateData(map);
            setIsDataLoaded(true);

        } catch (error) {
            console.error('Failed to load data', error);
            setStatus({ type: 'error', message: '無法載入菜單與訂購狀況，請重新整理頁面' });
        }
    };

    const handleDateToggle = (dateStr) => {
        if (dateData[dateStr]?.isFull) return;

        setSelectedDates(prev => {
            const newDates = { ...prev };
            if (newDates[dateStr]) {
                delete newDates[dateStr];
            } else {
                newDates[dateStr] = 'take_out'; // Default to take_out
            }
            return newDates;
        });
    };

    const handleDateTypeChange = (dateStr, type, e) => {
        e.stopPropagation(); // Prevent toggling the date selection
        setSelectedDates(prev => ({
            ...prev,
            [dateStr]: type
        }));
    };

    const handleMonthlySelect = (day) => {
        setMonthlyDay(day);
        const dates = getMonthlyDates(day);
        
        const fullDates = dates.filter(d => dateData[d]?.isFull);
        
        if (fullDates.length > 0) {
            setStatus({ type: 'error', message: `選擇的週期中包含已額滿的日期 (${fullDates.join(', ')})，無法進行月票訂購。` });
            setSelectedDates({});
            setMonthlyDay('');
            return;
        }
        
        // Convert array to object
        const dateObj = {};
        dates.forEach(d => {
            dateObj[d] = monthlyDiningType;
        });

        setSelectedDates(dateObj);
        setStatus({ type: '', message: '' });
    };

    // Update monthly dates when dining type changes
    React.useEffect(() => {
        if (orderType === 'monthly' && monthlyDay) {
            handleMonthlySelect(monthlyDay);
        }
    }, [monthlyDiningType]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const calculateTotal = () => {
        return Object.keys(selectedDates).length * PRICE_PER_MEAL;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: '', message: '' });

        const dateKeys = Object.keys(selectedDates);

        if (dateKeys.length === 0) {
            setStatus({ type: 'error', message: '請至少選擇一個日期' });
            return;
        }
        
        const fullDates = dateKeys.filter(d => dateData[d]?.isFull);
        if (fullDates.length > 0) {
            setStatus({ type: 'error', message: `以下日期已額滿: ${fullDates.join(', ')}。請取消這些日期後再試。` });
            loadData(); 
            return;
        }

        if (!formData.name) {
            setStatus({ type: 'error', message: '請填寫姓名' });
            return;
        }

        setLoading(true);
        try {
            // Convert selectedDates object to array of strings "YYYY-MM-DD:type"
            const formattedDates = dateKeys.map(date => `${date}:${selectedDates[date]}`);
            
            // Determine primary dining type (if all same, use that, else mixed)
            const types = new Set(Object.values(selectedDates));
            const primaryDiningType = types.size === 1 ? [...types][0] : 'mixed';

            const orderData = {
                customer_name: formData.name,
                phone_number: '', 
                order_type: orderType,
                dining_type: primaryDiningType,
                selected_dates: formattedDates,
                total_amount: calculateTotal(),
                payment_status: formData.paymentStatus === 'paid' ? '已付款' : '未付款',
                linepay_time: formData.linepayTime,
                created_at: new Date().toISOString()
            };

            await createOrder(orderData);
            setShowSuccessModal(true);
            
            await loadData();

        } catch (error) {
            setStatus({ type: 'error', message: '提交失敗: ' + error.message });
        } finally {
            setLoading(false);
        }
    };

    const handleCloseModal = () => {
        setShowSuccessModal(false);
        setSelectedDates({});
        setMonthlyDay('');
        setMonthlyDiningType('take_out');
        setFormData(prev => ({ ...prev, paymentStatus: 'unpaid', linepayTime: '' }));
        setStatus({ type: '', message: '' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <Header activePage="home" />

            <main className="max-w-4xl mx-auto px-4 py-8">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">共享午餐訂購</h1>
                    <p className="text-gray-600">每週一、三、五提供美味午餐，一份 ${PRICE_PER_MEAL}</p>
                </div>

                <Alert type={status.type} message={status.message} onClose={() => setStatus({type: '', message: ''})} />
                
                <Modal 
                    isOpen={showSuccessModal} 
                    onClose={handleCloseModal}
                    title="訂購成功"
                    type="success"
                    footer={
                        <button
                            type="button"
                            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-orange-600 text-base font-medium text-white hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:ml-3 sm:w-auto sm:text-sm"
                            onClick={handleCloseModal}
                        >
                            確定
                        </button>
                    }
                >
                    <p className="text-sm text-gray-500">
                        已收到您的餐點訂購，感謝支持共享廚房。
                    </p>
                </Modal>

                {!isDataLoaded ? (
                    <div className="flex justify-center py-20">
                        <div className="icon-loader animate-spin text-4xl text-orange-500"></div>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                        
                        {/* Section 1: Weekly Menu & Stats */}
                        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                            <SectionTitle number="1" title="本週餐點內容與剩餘份數" icon="icon-chef-hat" />
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {currentWeekDates.map(dateObj => {
                                    const info = dateData[dateObj.dateStr] || {};
                                    const remaining = info.limit !== Infinity ? Math.max(0, info.limit - info.count) : 999;
                                    const isFull = info.isFull;

                                    return (
                                        <div key={dateObj.dateStr} className={`border rounded-lg p-4 flex flex-col h-full ${isFull ? 'bg-gray-50 border-gray-200' : 'bg-orange-50 border-orange-200'}`}>
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="font-bold text-lg text-gray-800">
                                                    {dateObj.shortDate} <span className="text-sm font-normal text-gray-600">({dateObj.weekday})</span>
                                                </div>
                                                {isFull ? (
                                                    <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-bold">已額滿</span>
                                                ) : (
                                                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-bold">熱賣中</span>
                                                )}
                                            </div>
                                            <div className="flex-grow mb-3">
                                                <p className="text-sm text-gray-700 whitespace-pre-line">
                                                    {info.menu || <span className="text-gray-400 italic">尚無菜單介紹</span>}
                                                </p>
                                            </div>
                                            <div className="pt-3 border-t border-gray-200/50 mt-auto flex justify-between items-center text-sm">
                                                <span className="text-gray-500">剩餘份數</span>
                                                <span className={`font-bold ${remaining < 10 ? 'text-red-500' : 'text-gray-900'}`}>
                                                    {info.limit === Infinity ? '充足' : remaining}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Section 2: Date Selection */}
                        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                             <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                                <SectionTitle number="2" title="選擇訂餐日期" icon="icon-calendar" />
                                
                                {/* Toggle Tabs */}
                                <div className="flex bg-gray-100 p-1 rounded-lg self-start md:self-auto mb-4 md:mb-0 ml-11 md:ml-0">
                                    <button
                                        type="button"
                                        onClick={() => { setOrderType('daily'); setSelectedDates({}); }}
                                        className={`px-4 py-2 text-sm font-medium rounded-md transition ${orderType === 'daily' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        單日選擇
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setOrderType('monthly'); setSelectedDates({}); setMonthlyDay(''); }}
                                        className={`px-4 py-2 text-sm font-medium rounded-md transition ${orderType === 'monthly' ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        月票優惠
                                    </button>
                                </div>
                            </div>

                            {/* Dining Type Selection for Monthly Only */}
                            {orderType === 'monthly' && (
                                <div className="flex items-center space-x-6 mb-6 px-1">
                                    <span className="text-gray-700 font-bold flex items-center">
                                        <div className="icon-utensils text-orange-500 mr-2 text-sm"></div>
                                        用餐方式：
                                    </span>
                                    <label className="inline-flex items-center cursor-pointer">
                                        <input 
                                            type="radio" 
                                            className="w-4 h-4 text-orange-600 border-gray-300 focus:ring-orange-500" 
                                            name="monthlyDiningType" 
                                            value="take_out" 
                                            checked={monthlyDiningType === 'take_out'} 
                                            onChange={(e) => setMonthlyDiningType(e.target.value)} 
                                        />
                                        <span className="ml-2 text-gray-700">外帶</span>
                                    </label>
                                    <label className="inline-flex items-center cursor-pointer">
                                        <input 
                                            type="radio" 
                                            className="w-4 h-4 text-orange-600 border-gray-300 focus:ring-orange-500" 
                                            name="monthlyDiningType" 
                                            value="eat_in" 
                                            checked={monthlyDiningType === 'eat_in'} 
                                            onChange={(e) => setMonthlyDiningType(e.target.value)} 
                                        />
                                        <span className="ml-2 text-gray-700">內用</span>
                                    </label>
                                </div>
                            )}

                            {orderType === 'daily' ? (
                                <div className="space-y-8">
                                    {Object.keys(groupedDates).map((monthLabel, idx) => (
                                        <div key={monthLabel}>
                                            <h3 className="text-md font-bold text-gray-700 mb-3 ml-1">
                                                {monthLabel}
                                            </h3>
                                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                                {groupedDates[monthLabel].map((dateObj) => {
                                                    const info = dateData[dateObj.dateStr] || {};
                                                    const isSelected = !!selectedDates[dateObj.dateStr];
                                                    const currentType = selectedDates[dateObj.dateStr] || 'take_out';
                                                    const isFull = info.isFull;
                                                    
                                                    return (
                                                        <div 
                                                            key={dateObj.dateStr}
                                                            onClick={() => !isFull && handleDateToggle(dateObj.dateStr)}
                                                            className={`relative rounded-lg border transition flex flex-col items-center justify-between min-h-[6rem] cursor-pointer overflow-hidden
                                                                ${isFull 
                                                                    ? 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-60 p-3' 
                                                                    : isSelected
                                                                        ? 'border-orange-500 bg-orange-50 ring-1 ring-orange-500 text-orange-700 pt-3 pb-0 px-0' 
                                                                        : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50 p-3'
                                                                }`}
                                                        >
                                                            <div className="flex flex-col items-center flex-grow">
                                                                <div className="text-sm text-gray-500 mb-1">{dateObj.weekday}</div>
                                                                <div className="text-xl font-bold mb-1">{dateObj.shortDate.split('/')[1]}日</div>
                                                                
                                                                {isFull && <span className="text-xs text-red-500 font-bold">額滿</span>}
                                                                {!isFull && !isSelected && info.limit !== Infinity && (
                                                                    <span className="text-[10px] text-gray-400">餘 {Math.max(0, info.limit - info.count)}</span>
                                                                )}
                                                            </div>
                                                            
                                                            {isSelected && (
                                                                <div 
                                                                    className="w-full mt-2 pt-2 border-t border-orange-200 flex justify-center space-x-3"
                                                                    onClick={(e) => e.stopPropagation()}
                                                                >
                                                                    <label className="inline-flex items-center cursor-pointer group">
                                                                        <input 
                                                                            type="checkbox" 
                                                                            className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500 cursor-pointer"
                                                                            checked={currentType === 'eat_in'}
                                                                            onChange={(e) => handleDateTypeChange(dateObj.dateStr, 'eat_in', e)}
                                                                        />
                                                                        <span className="ml-1 text-xs text-gray-700 font-medium group-hover:text-orange-700 select-none">內用</span>
                                                                    </label>
                                                                    <label className="inline-flex items-center cursor-pointer group">
                                                                        <input 
                                                                            type="checkbox" 
                                                                            className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500 cursor-pointer"
                                                                            checked={currentType === 'take_out'}
                                                                            onChange={(e) => handleDateTypeChange(dateObj.dateStr, 'take_out', e)}
                                                                        />
                                                                        <span className="ml-1 text-xs text-gray-700 font-medium group-hover:text-orange-700 select-none">外帶</span>
                                                                    </label>
                                                                </div>
                                                            )}
                                                            
                                                            {isSelected && !isFull && (
                                                                 <div className="absolute top-1.5 right-1.5 icon-circle-check text-orange-500 text-xs"></div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-gray-50 rounded-lg p-6">
                                    <p className="text-sm text-gray-600 mb-4">
                                        選擇固定每週幾用餐，系統將自動為您選取接下來四週的對應日期。
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        {[
                                            { label: '每週一', value: 1 },
                                            { label: '每週三', value: 3 },
                                            { label: '每週五', value: 5 }
                                        ].map((option) => (
                                            <button
                                                key={option.value}
                                                type="button"
                                                onClick={() => handleMonthlySelect(option.value)}
                                                className={`p-4 rounded-lg border font-bold transition flex items-center justify-center
                                                    ${monthlyDay === option.value
                                                        ? 'border-orange-500 bg-white text-orange-600 ring-2 ring-orange-500' 
                                                        : 'border-gray-200 bg-white hover:border-orange-300 text-gray-700'}`}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                    {Object.keys(selectedDates).length > 0 && (
                                        <div className="mt-6 pt-4 border-t border-gray-200">
                                            <span className="text-sm font-semibold text-gray-700 block mb-2">已自動選取日期：</span>
                                            <div className="flex flex-wrap gap-2">
                                                {Object.keys(selectedDates).map(d => (
                                                    <span key={d} className="bg-white border border-gray-200 px-2 py-1 rounded text-xs text-gray-600 flex items-center">
                                                        {d} 
                                                        <span className={`ml-2 w-2 h-2 rounded-full ${selectedDates[d] === 'eat_in' ? 'bg-orange-500' : 'bg-gray-400'}`} title={selectedDates[d] === 'eat_in' ? '內用' : '外帶'}></span>
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="mt-2 text-xs text-gray-400 flex gap-3">
                                                <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-orange-500 mr-1"></span> 內用</span>
                                                <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-gray-400 mr-1"></span> 外帶</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </section>

                        {/* Section 3: Ordering Person */}
                        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                            <SectionTitle number="3" title="訂購人資料" icon="icon-user" />
                            <div className="pl-11">
                                <label className="block text-sm font-medium text-gray-700 mb-1">姓名 <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full max-w-md rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 border p-3"
                                    placeholder="請輸入您的姓名"
                                />
                                <p className="mt-2 text-xs text-gray-500">此姓名將用於取餐與查詢訂單，請務必填寫正確。</p>
                            </div>
                        </section>

                        {/* Section 4: Payment Info */}
                        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
                            <SectionTitle number="4" title="付款資訊" icon="icon-credit-card" />
                            
                            <div className="pl-11">
                                <div className="bg-orange-50 p-5 rounded-lg mb-6 border border-orange-100">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-gray-600">餐點份數</span>
                                        <span className="font-medium text-gray-900">{Object.keys(selectedDates).length} 份</span>
                                    </div>
                                    <div className="flex justify-between items-center border-t border-orange-200 pt-2 mt-2">
                                        <span className="text-gray-800 font-bold">總金額</span>
                                        <span className="text-2xl font-bold text-orange-600">${calculateTotal()}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                     <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">付款狀態</label>
                                        <select
                                            name="paymentStatus"
                                            value={formData.paymentStatus}
                                            onChange={handleInputChange}
                                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 border p-2"
                                        >
                                            <option value="unpaid">尚未付款</option>
                                            <option value="paid">已付款</option>
                                        </select>
                                    </div>
                                    {formData.paymentStatus === 'paid' && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">LinePay 時間</label>
                                            <input
                                                type="text"
                                                name="linepayTime"
                                                value={formData.linepayTime}
                                                onChange={handleInputChange}
                                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 border p-2"
                                                placeholder={`例如：${new Date().getMonth() + 1}/${new Date().getDate()} 12:30`}
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="mt-8">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-orange-300 disabled:cursor-not-allowed transition"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="icon-loader animate-spin mr-2"></div>
                                                處理中...
                                            </>
                                        ) : (
                                            '確認送出訂單'
                                        )}
                                    </button>
                                </div>
                            </div>
                        </section>

                    </form>
                )}
            </main>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);