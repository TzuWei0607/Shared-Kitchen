function Modal({ isOpen, onClose, title, children, footer, type = 'info' }) {
    if (!isOpen) return null;

    const iconStyles = {
        success: 'bg-green-100 text-green-600',
        error: 'bg-red-100 text-red-600',
        info: 'bg-blue-100 text-blue-600',
        warning: 'bg-yellow-100 text-yellow-600'
    };

    const icons = {
        success: 'icon-check',
        error: 'icon-triangle-alert',
        info: 'icon-info',
        warning: 'icon-circle-alert'
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div 
                    className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" 
                    onClick={onClose}
                    aria-hidden="true"
                ></div>

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                    <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                        <div className="sm:flex sm:items-start">
                            {type !== 'none' && (
                                <div className={`mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full sm:mx-0 sm:h-10 sm:w-10 ${iconStyles[type]}`}>
                                    <div className={`${icons[type]} text-lg`}></div>
                                </div>
                            )}
                            <div className={`mt-3 text-center sm:mt-0 sm:text-left w-full ${type !== 'none' ? 'sm:ml-4' : ''}`}>
                                {title && (
                                    <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                                        {title}
                                    </h3>
                                )}
                                <div className="mt-2">
                                    {children}
                                </div>
                            </div>
                        </div>
                    </div>
                    {footer && (
                        <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                            {footer}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}