
export default function NavBar({isSticky, children,backgroundColor}) {
    return (
        <nav className={`w-full ${isSticky ? 'sticky top-0 z-50' : ''}`}
         style={{ backgroundColor,}}>
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                
                    {children}
            </div>
        </nav>
    );
}