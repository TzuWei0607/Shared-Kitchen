function Alert({ type = 'info', message, onClose }) {
    if (!message) return null;

    const styles = {
        info: 'bg-blue-50 text-blue-800 border-blue-200',
        success: 'bg-green-50 text-green-800 border-green-200',
        warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
        error: 'bg-red-50 text-red-800 border-red-200',
    };

    const icons = {
        info: 'icon-info',
        success: 'icon-circle-check',
        warning: 'icon-triangle-alert',
        error: 'icon-circle-alert',
    };

    return (
        <div className={`rounded-md p-4 mb-4 border ${styles[type]} flex items-start`}>
            <div className="flex-shrink-0">
                <div className={`${icons[type]} text-lg`}></div>
            </div>
            <div className="ml-3 flex-1 md:flex md:justify-between">
                <p className="text-sm">{message}</p>
            </div>
            {onClose && (
                <div className="ml-auto pl-3">
                    <div className="-mx-1.5 -my-1.5">
                        <button
                            onClick={onClose}
                            className={`inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 ${styles[type].split(' ')[1]}`}
                        >
                            <span className="sr-only">Dismiss</span>
                            <div className="icon-x text-sm"></div>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}