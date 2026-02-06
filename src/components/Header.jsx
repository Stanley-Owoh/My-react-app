const Header = () => {
    const myName = "Stanley Owoh"
    return ( 
        <header className="fixed top-0 left-0 w-full h-16 bg-gray-800 border-b border-gray-700 text-white z-50 flex items-center px-4">
            <div className="max-w-[1220px] justify-between mx-auto place-items-center flex w-full h-full">
            <h1 className="pl-4 text-3xl">
                <a href="#" className="text-gray-100 font-bold">React App</a>
                </h1>
            <nav>
                <ul className="navlinks flex gap-6 pr-4">
                    <li className="relative pl-4 text-lg"><a href="index.html" className="hover:text-blue-500 text-gray-100 font-semibold relative after:h-[2px] after:w-0 after:bg-blue-600 after:absolute after:-bottom-1 after:transition-all after:duration-300 after:block after:left-0 hover:after:w-full">Home</a></li>
                    <li className="relative pl-4 text-lg"><a href="#" className="hover:text-blue-500 text-gray-100 font-semibold relative after:h-[2px] after:w-0 after:bg-blue-600 after:absolute after:-bottom-1 after:transition-all after:duration-300 after:block after:left-0 hover:after:w-full">About</a></li>
                    <li className="relative pl-4 text-lg"><a href="#" className="hover:text-blue-500 text-gray-100 font-semibold relative after:h-[2px] after:w-0 after:bg-blue-600 after:absolute after:-bottom-1 after:transition-all after:duration-300 after:block after:left-0 hover:after:w-full">Services</a></li>
                    <li className="relative pl-4 text-lg"><a href="#" className="hover:text-blue-500 text-gray-100 font-semibold relative after:h-[2px] after:w-0 after:bg-blue-600 after:absolute after:-bottom-1 after:transition-all after:duration-300 after:block after:left-0 hover:after:w-full">Contact</a></li>
                </ul>
            </nav>
            </div>
        </header>
    )
};
export default Header;