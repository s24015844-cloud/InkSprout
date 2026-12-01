import React, {useEffect, useRef, useState} from "react";
import {Link, useLocation, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import Search from "./Search";
import {logout} from "../../actions/userActions";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import {Favorite, HeartBroken, Person, ShoppingBag} from "@mui/icons-material";
import {HashLink} from "react-router-hash-link";

export default function Header() {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();

    const {isAuthenticated, user} = useSelector((state) => state.authState);
    const {items: cartItems} = useSelector((state) => state.cartState);
    // Optional: Pull wishlist state if available in Redux
    const {books: wishlistItems = []} = useSelector((state) => state.wishlistState);

    const [isOpen, setIsOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const dropdownRef = useRef(null);

    const logoutHandler = () => {
        dispatch(logout);
        setIsOpen(false);
    };

    // Close dropdown on click outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const isActive = (path) => {
        const [pathname, hash] = path.split('#');
        return location.pathname === pathname && location.hash === (hash ? `#${hash}` : '');
    };


    const navLinks = [{label: "Home", path: "/#home"}, {label: "Shop", path: "/#shop"}, {
        label: "Seller notes", path: "/#notes"
    }, {label: "Offers", path: "/#offers"},];


    const [hasIncreased, setHasIncreased] = useState(false);
    const [hasDecreased, setHasDecreased] = useState(false);
    const prevLengthRef = useRef(wishlistItems.length);

    useEffect(() => {
        setHasIncreased(wishlistItems.length > prevLengthRef.current);
        setHasDecreased(wishlistItems.length < prevLengthRef.current);
        setTimeout(() => {
            setHasIncreased(false)
            setHasDecreased(false)
        }, [300])
        prevLengthRef.current = wishlistItems.length;
    }, [wishlistItems.length]);


    return (<header
        className="sticky top-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-8 selection:bg-indigo-500 selection:text-white shadow-black/30 shadow-2xl!">


        {/* Inline Keyframe Animations for Header Ambient Lights */}
        <style>{`
        @keyframes header-float-1 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(40px, 10px) scale(1.2); }
        }
        @keyframes header-float-2 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-35px, -10px) scale(1.15); }
        }
        .animate-header-glow-1 {
          animation: header-float-1 10s ease-in-out infinite;
        }
        .animate-header-glow-2 {
          animation: header-float-2 12s ease-in-out infinite;
        }
      `}</style>

        {/* Dynamic Animated Ambient Background Lights */}
        {/*<div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">*/}
        {/*    /!* Left Indigo Light *!/*/}
        {/*    <div className="animate-header-glow-1 absolute -left-75 -top-10 h-44 w-72 rounded-full bg-indigo-500/15 blur-2xl sm:h-56 sm:w-96"/>*/}

        {/*    /!* Center Violet/Purple Accent *!/*/}
        {/*    <div className="animate-header-glow-2 absolute left-2/5 -top-12 h-36 w-64 -translate-x-1/2 rounded-full bg-purple-600/15 blur-2xl"/>*/}

        {/*    /!* Right Blue Glow *!/*/}
        {/*    <div className="animate-header-glow-1 absolute -right-10 -top-10 h-44 w-72 rounded-full bg-blue-500/15 blur-2xl sm:h-56 sm:w-96"/>*/}
        {/*</div>*/}


        <div className="py-2 max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-6">

            {/* Logo Section */}
            <div className="shrink-0 flex items-center gap-3">
                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="p-1.5 md:hidden text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
                    aria-label="Toggle Menu"
                >
                    {mobileMenuOpen ? <CloseIcon/> : <MenuIcon/>}
                </button>

                <Link to="/" className="flex items-center focus:outline-none rounded-lg">
                    <img
                        src="/images/logo.png"
                        alt="InkSprout Logo"
                        className="h-15 w-auto object-contain brightness-125 hover:brightness-150 transition-all duration-300"
                    />
                </Link>
            </div>


            {/*/!* Search Bar Container *!/*/}
            <div className="">
                <Search/>
            </div>


            {/* Center Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 font-medium text-sm">
                {navLinks.map((link) => (<HashLink
                    smooth
                    key={link.label}
                    to={link.path}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${isActive(link.path) ? "text-indigo-400 bg-indigo-500/10 font-semibold" : "text-slate-300 hover:text-white hover:bg-slate-900"}`}
                >
                    {link.label}
                </HashLink>))}
            </nav>

            {/* Right Action Items */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">

                {/* Wishlist Button */}
                <Link
                    to="/wishlist"
                    className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition-all active:scale-95 group"
                    aria-label="Wishlist"
                >
                    <div className="relative flex items-center justify-center w-6">
                        {!(hasDecreased || hasIncreased) && (wishlistItems.length > 0 ?
                            <Favorite className="w-6 h-6 text-rose-400 group-hover:text-rose-400 transition-colors"/> :
                            <FavoriteBorderIcon className="w-6 h-6 text-rose-400 group-hover:text-rose-400 transition-colors"/>)}

                        {hasIncreased &&
                            <div className="w-6! h-6! text-rose-400 group-hover:text-rose-400 transition-transform zoom-150 duration-300 animate-ping">
                                <Favorite/>
                            </div>}
                        {hasDecreased &&
                            <div className="w-6! h-6! text-rose-400 group-hover:text-rose-400 transition-transform zoom-150 duration-300 animate-ping">
                                <HeartBroken/>
                            </div>}

                    </div>


                    {wishlistItems.length > 0 && (
                        <span className="absolute -top-1 -right-1 bg-rose-950/75 text-rose-500 text-[11px]! font-bold h-5 min-w-5 px-1 flex items-center justify-center rounded-full border-2 border-transparent shadow-md">
                            {wishlistItems.length}
                        </span>)}
                </Link>

                {/* Shopping Cart Button */}
                <Link
                    to="/cart"
                    className="relative p-2 text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition-all active:scale-95 group"
                    aria-label="Shopping Cart"
                >
                    <ShoppingCartIcon
                        className="w-6 h-6 text-slate-300 group-hover:text-indigo-400 transition-colors"/>
                    {cartItems.length > 0 && (<span
                        className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold h-5 min-w-5 px-1 flex items-center justify-center rounded-full border-2 border-slate-950 shadow-md animate-pulse">
                        {cartItems.length}
                    </span>)}
                </Link>

                <div className="h-5 w-px bg-slate-800 my-auto hidden sm:block"/>

                {/* Profile / Auth Dropdown */}
                {isAuthenticated ? (<div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center gap-2.5 p-1.5 pl-2 pr-3 rounded-full border border-slate-800 hover:border-slate-700 bg-slate-900/60 hover:bg-slate-900 text-slate-200 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                    >
                        <img
                            className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/30"
                            src={user.avatar || "/images/default_avatar.jpg"}
                            alt={user.name || "Avatar"}
                        />
                        <span
                            className="text-sm font-medium text-slate-200 hidden sm:inline-block max-w-[100px] truncate">
                            {user.name}
                        </span>
                    </button>

                    {/* Enhanced Dropdown Menu */}
                    {isOpen && (<div
                        className="absolute right-0 mt-2 w-56 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="px-4 py-2 border-b border-slate-800">
                            <p className="text-xs text-slate-400">Signed in as</p>
                            <p className="text-sm font-bold text-indigo-400 truncate">{user.email || user.name}</p>
                        </div>

                        <div className="py-1">
                            {user.role === "admin" && (<button
                                onClick={() => {
                                    navigate("/admin/dashboard");
                                    setIsOpen(false);
                                }}
                                className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-indigo-400 hover:bg-indigo-500/10 hover:text-indigo-300 transition-colors"
                            >
                                <DashboardIcon fontSize="small"/>
                                Dashboard
                            </button>)}

                            <button
                                onClick={() => {
                                    navigate("/myprofile");
                                    setIsOpen(false);
                                }}
                                className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                            >
                                <Person fontSize="small"/>
                                My Profile
                            </button>

                            <button
                                onClick={() => {
                                    navigate("/orders");
                                    setIsOpen(false);
                                }}
                                className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                            >
                                <ShoppingBag fontSize="small"/>
                                Orders
                            </button>
                        </div>

                        <div className="border-t border-slate-800 pt-1 mt-1">
                            <button
                                onClick={logoutHandler}
                                className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
                            >
                                <LogoutIcon fontSize="small"/>
                                Log Out
                            </button>
                        </div>
                    </div>)}
                </div>) : (<Link to="/login">
                    <button
                        type="button"
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-md shadow-indigo-600/20 transition-all duration-200"
                    >
                        Login
                    </button>
                </Link>)}
            </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (<div className="md:hidden border-t border-slate-800/80 py-4 px-2 space-y-3">
            <div className="px-2 pb-2">
                <Search/>
            </div>
            <nav className="flex flex-col space-y-1">
                {navLinks.map((link) => (<Link
                    key={link.label}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive(link.path) ? "text-indigo-400 bg-indigo-500/10" : "text-slate-300 hover:bg-slate-900 hover:text-white"}`}
                >
                    {link.label}
                </Link>))}
            </nav>
        </div>)}
    </header>);
}


//
// import React, { useEffect, useRef, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import Search from "./Search";
// import { logout } from "../../actions/userActions";
//
// // Icons
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
// import DashboardIcon from "@mui/icons-material/Dashboard";
// import LogoutIcon from "@mui/icons-material/Logout";
// import MenuIcon from "@mui/icons-material/Menu";
// import CloseIcon from "@mui/icons-material/Close";
// import { Favorite, HeartBroken, Person, ShoppingBag } from "@mui/icons-material";
// import { HashLink } from "react-router-hash-link";
//
// export default function Header() {
//     const navigate = useNavigate();
//     const location = useLocation();
//     const dispatch = useDispatch();
//
//     const { isAuthenticated, user } = useSelector((state) => state.authState);
//     const { items: cartItems = [] } = useSelector((state) => state.cartState);
//     const { books: wishlistItems = [] } = useSelector((state) => state.wishlistState);
//
//     const [isOpen, setIsOpen] = useState(false);
//     const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//     const dropdownRef = useRef(null);
//
//     const logoutHandler = () => {
//         dispatch(logout);
//         setIsOpen(false);
//     };
//
//     // Close dropdown on click outside
//     useEffect(() => {
//         function handleClickOutside(event) {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setIsOpen(false);
//             }
//         }
//
//         document.addEventListener("mousedown", handleClickOutside);
//         return () => document.removeEventListener("mousedown", handleClickOutside);
//     }, []);
//
//     const isActive = (path) => {
//         const [pathname, hash] = path.split("#");
//         return (
//             location.pathname === pathname &&
//             location.hash === (hash ? `#${hash}` : "")
//         );
//     };
//
//     const navLinks = [
//         { label: "Home", path: "/#home" },
//         { label: "Shop", path: "/#shop" },
//         { label: "Seller notes", path: "/#notes" },
//         { label: "Offers", path: "/#offers" },
//     ];
//
//     const [hasIncreased, setHasIncreased] = useState(false);
//     const [hasDecreased, setHasDecreased] = useState(false);
//     const prevLengthRef = useRef(wishlistItems.length);
//
//     useEffect(() => {
//         setHasIncreased(wishlistItems.length > prevLengthRef.current);
//         setHasDecreased(wishlistItems.length < prevLengthRef.current);
//         const timer = setTimeout(() => {
//             setHasIncreased(false);
//             setHasDecreased(false);
//         }, 300);
//         prevLengthRef.current = wishlistItems.length;
//         return () => clearTimeout(timer);
//     }, [wishlistItems.length]);
//
//     return (
//         <header className="sticky top-0 z-50 overflow-hidden border-b border-slate-800/80 bg-slate-950/80 px-4 backdrop-blur-md selection:bg-indigo-500 selection:text-white sm:px-8">
//
//             <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 py-3 sm:gap-6">
//                 {/* Logo Section */}
//                 <div className="flex shrink-0 items-center gap-3">
//                     {/* Mobile Menu Button */}
//                     <button
//                         onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                         className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-900 hover:text-white md:hidden"
//                         aria-label="Toggle Menu"
//                     >
//                         {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
//                     </button>
//
//                     <Link to="/" className="flex items-center rounded-lg focus:outline-none">
//                         <img
//                             src="/images/logo.png"
//                             alt="InkSprout Logo"
//                             className="h-12 w-auto object-contain brightness-125 transition-all duration-300 hover:brightness-150"
//                         />
//                     </Link>
//                 </div>
//
//                 {/* Search Bar Container */}
//                 <div>
//                     <Search />
//                 </div>
//
//                 {/* Center Desktop Navigation */}
//                 <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
//                     {navLinks.map((link) => (
//                         <HashLink
//                             smooth
//                             key={link.label}
//                             to={link.path}
//                             className={`rounded-lg px-3 py-1.5 transition-colors ${
//                                 isActive(link.path)
//                                     ? "bg-indigo-500/10 font-semibold text-indigo-400"
//                                     : "text-slate-300 hover:bg-slate-900 hover:text-white"
//                             }`}
//                         >
//                             {link.label}
//                         </HashLink>
//                     ))}
//                 </nav>
//
//                 {/* Right Action Items */}
//                 <div className="flex shrink-0 items-center gap-2 sm:gap-3">
//                     {/* Wishlist Button */}
//                     <Link
//                         to="/wishlist"
//                         className="group relative rounded-lg p-2 text-slate-300 transition-all active:scale-95 hover:bg-slate-900 hover:text-white"
//                         aria-label="Wishlist"
//                     >
//                         <div className="relative flex w-6 items-center justify-center">
//                             {!(hasDecreased || hasIncreased) &&
//                                 (wishlistItems.length > 0 ? (
//                                     <Favorite className="h-6 w-6 text-rose-400 transition-colors group-hover:text-rose-400" />
//                                 ) : (
//                                     <FavoriteBorderIcon className="h-6 w-6 text-rose-400 transition-colors group-hover:text-rose-400" />
//                                 ))}
//
//                             {hasIncreased && (
//                                 <div className="zoom-150 h-6 w-6 animate-ping text-rose-400 transition-transform duration-300 group-hover:text-rose-400">
//                                     <Favorite />
//                                 </div>
//                             )}
//                             {hasDecreased && (
//                                 <div className="zoom-150 h-6 w-6 animate-ping text-rose-400 transition-transform duration-300 group-hover:text-rose-400">
//                                     <HeartBroken />
//                                 </div>
//                             )}
//                         </div>
//
//                         {wishlistItems.length > 0 && (
//                             <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-transparent bg-rose-950/75 px-1 text-[11px] font-bold text-rose-500 shadow-md">
//                                 {wishlistItems.length}
//                             </span>
//                         )}
//                     </Link>
//
//                     {/* Shopping Cart Button */}
//                     <Link
//                         to="/cart"
//                         className="group relative rounded-lg p-2 text-slate-300 transition-all active:scale-95 hover:bg-slate-900 hover:text-white"
//                         aria-label="Shopping Cart"
//                     >
//                         <ShoppingCartIcon className="h-6 w-6 text-slate-300 transition-colors group-hover:text-indigo-400" />
//                         {cartItems.length > 0 && (
//                             <span className="absolute -right-1 -top-1 flex h-5 min-w-5 animate-pulse items-center justify-center rounded-full border-2 border-slate-950 bg-indigo-600 px-1 text-[10px] font-bold text-white shadow-md">
//                                 {cartItems.length}
//                             </span>
//                         )}
//                     </Link>
//
//                     <div className="my-auto hidden h-5 w-px bg-slate-800 sm:block" />
//
//                     {/* Profile / Auth Dropdown */}
//                     {isAuthenticated ? (
//                         <div className="relative" ref={dropdownRef}>
//                             <button
//                                 onClick={() => setIsOpen(!isOpen)}
//                                 className="flex items-center gap-2.5 rounded-full border border-slate-800 bg-slate-900/60 p-1.5 pl-2 pr-3 text-slate-200 transition-all hover:border-slate-700 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
//                                 aria-haspopup="true"
//                                 aria-expanded={isOpen}
//                             >
//                                 <img
//                                     className="h-8 w-8 rounded-full object-cover ring-2 ring-indigo-500/30"
//                                     src={user?.avatar || "/images/default_avatar.jpg"}
//                                     alt={user?.name || "Avatar"}
//                                 />
//                                 <span className="hidden max-w-[100px] truncate text-sm font-medium text-slate-200 sm:inline-block">
//                                     {user?.name}
//                                 </span>
//                             </button>
//
//                             {/* Enhanced Dropdown Menu */}
//                             {isOpen && (
//                                 <div className="animate-in fade-in slide-in-from-top-2 absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-slate-800 bg-slate-900/95 py-2 shadow-2xl backdrop-blur-lg duration-150">
//                                     <div className="border-b border-slate-800 px-4 py-2">
//                                         <p className="text-xs text-slate-400">Signed in as</p>
//                                         <p className="truncate text-sm font-bold text-indigo-400">
//                                             {user?.email || user?.name}
//                                         </p>
//                                     </div>
//
//                                     <div className="py-1">
//                                         {user?.role === "admin" && (
//                                             <button
//                                                 onClick={() => {
//                                                     navigate("/admin/dashboard");
//                                                     setIsOpen(false);
//                                                 }}
//                                                 className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-indigo-400 transition-colors hover:bg-indigo-500/10 hover:text-indigo-300"
//                                             >
//                                                 <DashboardIcon fontSize="small" />
//                                                 Dashboard
//                                             </button>
//                                         )}
//
//                                         <button
//                                             onClick={() => {
//                                                 navigate("/myprofile");
//                                                 setIsOpen(false);
//                                             }}
//                                             className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
//                                         >
//                                             <Person fontSize="small" />
//                                             My Profile
//                                         </button>
//
//                                         <button
//                                             onClick={() => {
//                                                 navigate("/orders");
//                                                 setIsOpen(false);
//                                             }}
//                                             className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
//                                         >
//                                             <ShoppingBag fontSize="small" />
//                                             Orders
//                                         </button>
//                                     </div>
//
//                                     <div className="mt-1 border-t border-slate-800 pt-1">
//                                         <button
//                                             onClick={logoutHandler}
//                                             className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-rose-400 transition-colors hover:bg-rose-500/10 hover:text-rose-300"
//                                         >
//                                             <LogoutIcon fontSize="small" />
//                                             Log Out
//                                         </button>
//                                     </div>
//                                 </div>
//                             )}
//                         </div>
//                     ) : (
//                         <Link to="/login">
//                             <button
//                                 type="button"
//                                 className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-indigo-600/20 transition-all duration-200 hover:bg-indigo-500 active:bg-indigo-700"
//                             >
//                                 Login
//                             </button>
//                         </Link>
//                     )}
//                 </div>
//             </div>
//
//             {/* Mobile Drawer Navigation */}
//             {mobileMenuOpen && (
//                 <div className="space-y-3 border-t border-slate-800/80 px-2 py-4 md:hidden">
//                     <div className="px-2 pb-2">
//                         <Search />
//                     </div>
//                     <nav className="flex flex-col space-y-1">
//                         {navLinks.map((link) => (
//                             <HashLink
//                                 smooth
//                                 key={link.label}
//                                 to={link.path}
//                                 onClick={() => setMobileMenuOpen(false)}
//                                 className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
//                                     isActive(link.path)
//                                         ? "bg-indigo-500/10 text-indigo-400"
//                                         : "text-slate-300 hover:bg-slate-900 hover:text-white"
//                                 }`}
//                             >
//                                 {link.label}
//                             </HashLink>
//                         ))}
//                     </nav>
//                 </div>
//             )}
//         </header>
//     );
// }