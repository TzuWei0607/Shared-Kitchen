function Header({ activePage }) {
    const navItems = [
        { name: '線上訂餐', path: 'index.html', id: 'home' },
        { name: '訂單查詢', path: 'inquiry.html', id: 'inquiry' },
        { name: '後台管理', path: 'admin.html', id: 'admin' },
    ];

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="flex-shrink-0 flex items-center">
                            <div className="icon-utensils text-orange-500 text-2xl mr-2"></div>
                            <span className="font-bold text-xl text-gray-800">共享午餐</span>
                        </div>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            {navItems.map((item) => (
                                <a
                                    key={item.id}
                                    href={item.path}
                                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                                        activePage === item.id
                                            ? 'border-orange-500 text-gray-900'
                                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                    }`}
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Mobile menu */}
            <div className="sm:hidden flex justify-around border-t border-gray-200 py-2">
                 {navItems.map((item) => (
                    <a
                        key={item.id}
                        href={item.path}
                        className={`text-sm font-medium ${
                            activePage === item.id ? 'text-orange-600' : 'text-gray-500'
                        }`}
                    >
                        {item.name}
                    </a>
                ))}
            </div>
        </header>
    );
}