import React, { useState } from 'react';

const navigation = [
  { 
    name: 'Item 1 (Home)', 
    href: '#', 
    current: true, 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ) 
  },
  { 
    name: 'Item 2', 
    href: '#', 
    current: false, 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-green-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    )
  },
  { 
    name: 'Item 3 (Dropdown)', 
    href: '#', 
    current: false,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-green-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
    subMenu: [
      { name: 'Sub Item 3.1', href: '#' },
      { name: 'Sub Item 3.2', href: '#' },
      { name: 'Sub Item 3.3', href: '#' },
    ] 
  },
  { 
    name: 'Item 4', 
    href: '#', 
    current: false, 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-purple-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    )
  },
  { name: 'Item 5', href: '#', current: false },
  { name: 'Item 6', href: '#', current: false },
];

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = (e) => {
    e.preventDefault();
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className="fixed top-0 left-0 w-full border-b bg-white font-sans min-h-[60px] tracking-wide z-40 shadow-sm">
      <div className="flex items-center px-8 py-3 gap-10 w-full">
        
        {/* Logo Section */}
        <a href="/" className="flex items-center gap-2 shrink-0">
           <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
             L
           </div>
           <span className="font-bold text-xl text-gray-800">Logo</span>
        </a>

        {/* Desktop Navigation */}
        <div id="collapseMenu" className="hidden lg:block">
          <ul className="flex gap-x-6">
            {navigation.map((item, index) => (
              <li 
                key={index} 
                className={`relative group inline-flex items-center h-full py-2`}
              >
                <a
                  href={item.href}
                  className={`flex items-center gap-2 hover:text-blue-600 text-[15px] font-bold transition-colors duration-200 
                    ${item.current ? 'text-blue-600' : 'text-gray-600'}`}
                >
                  {item.icon && <span className="w-5 h-5">{item.icon}</span>}
                  
                  {item.name}

                  {item.subMenu && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="16px" height="16px" className="ml-1" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 16a1 1 0 0 1-.71-.29l-6-6a1 1 0 0 1 1.42-1.42l5.29 5.3 5.29-5.29a1 1 0 0 1 1.41 1.41l-6 6a1 1 0 0 1-.7.29z" />
                    </svg>
                  )}
                </a>

                {item.subMenu && (
                  <ul className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg border border-gray-100 min-w-[200px] z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left">
                    {item.subMenu.map((subItem, subIndex) => (
                      <li key={subIndex} className="border-b last:border-0 border-gray-100">
                        <a 
                          href={subItem.href} 
                          className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-blue-600 text-sm font-semibold transition-colors"
                        >
                          {subItem.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Auth Buttons & Mobile Toggle - Aligned to the right */}
        <div className="flex items-center ml-auto gap-4">
            
            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center gap-4">
                <a href="/login" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">
                    Log In
                </a>
                <a href="/signup" className="text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full transition-colors">
                    Sign Up
                </a>
            </div>

            {/* Mobile Toggle Button */}
            <button
                id="toggleOpen"
                className="lg:hidden p-2 text-gray-600 hover:text-blue-600 focus:outline-none"
                onClick={handleMenuToggle}
            >
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
            </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 lg:hidden" 
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
      
      <div className={`fixed top-0 left-0 bottom-0 w-[280px] bg-white shadow-2xl z-50 transition-transform duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        {/* Mobile Header */}
        <div className="flex items-center justify-between p-6 border-b">
           <span className="font-bold text-xl text-gray-800">Menu</span>
           <button onClick={handleMenuToggle} className="text-gray-500 hover:text-red-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Mobile Links */}
        <div className="p-4 overflow-y-auto h-[calc(100vh-80px)] flex flex-col">
          <ul className="space-y-4 flex-1">
            {navigation.map((item, index) => (
              <li key={index} className="block">
                <div className={`rounded-lg overflow-hidden ${item.current ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50 border border-gray-100'}`}>
                  <a
                    href={item.href}
                    className={`flex items-center p-3 gap-3 ${item.current ? 'text-blue-600' : 'text-gray-700'}`}
                  >
                    {item.icon && <span className="w-6 h-6">{item.icon}</span>}
                    <span className="font-bold text-[15px]">{item.name}</span>
                  </a>

                  {item.subMenu && (
                    <div className="bg-white border-t border-gray-100">
                      {item.subMenu.map((subItem, subIndex) => (
                        <a 
                          key={subIndex}
                          href={subItem.href} 
                          className="block py-2.5 px-10 text-gray-500 hover:text-blue-600 font-medium text-sm border-b last:border-0 border-gray-50"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Mobile Auth Buttons */}
          <div className="mt-8 pt-6 border-t border-gray-100 space-y-3">
              <a href="/login" className="block w-full text-center text-gray-600 font-bold hover:text-blue-600 transition-colors py-2">
                  Log In
              </a>
              <a href="/signup" className="block w-full text-center text-white bg-blue-600 hover:bg-blue-700 font-bold py-3 rounded-lg transition-colors">
                  Sign Up
              </a>
          </div>

        </div>
      </div>
    </header>
  );
}

export default NavBar;