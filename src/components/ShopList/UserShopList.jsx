// import { useEffect, useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import QRModal from './QRModal';
// import { 
//     Loader2, Search, X, Store, MapPin, Phone, 
//     QrCode, Info, ArrowLeft, ArrowRight, Globe
// } from 'lucide-react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
// import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import { API_BASE_URL } from '../../apiConfig';
// import { fetchWithAuth } from "../../auth/fetchWithAuth";

// const API_BASE = `${API_BASE_URL}/api/qrcode`;
// const ITEMS_PER_PAGE = 8;

// /**
//  * PRODUCTION-LEVEL SKELETON LOADER
//  * Matches ExploreShops exactly
//  */
// const ShopSkeleton = () => (
//     <div className="bg-white rounded-2xl border border-slate-200 p-4 h-[380px] animate-pulse">
//         <div className="w-full h-40 bg-slate-100 rounded-xl mb-4" />
//         <div className="h-5 bg-slate-100 rounded w-2/3 mb-3" />
//         <div className="space-y-2">
//             <div className="h-3 bg-slate-50 rounded w-1/2" />
//             <div className="h-3 bg-slate-50 rounded w-1/3" />
//         </div>
//         <div className="mt-auto pt-4">
//             <div className="h-10 bg-slate-100 rounded-lg w-full" />
//         </div>
//     </div>
// );

// export default function UserShopList() {
//     const { t } = useTranslation();
//     const navigate = useNavigate();

//     const [shops, setShops] = useState([]);
//     const [filteredShops, setFilteredShops] = useState([]); 
//     const [selectedShop, setSelectedShop] = useState(null);
//     const [qrData, setQrData] = useState(null);
//     const [error, setError] = useState(null);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [currentPage, setCurrentPage] = useState(1);
//     const [loadingShopId, setLoadingShopId] = useState(null);
//     const [isLoading, setIsLoading] = useState(true);
//     const [totalPages, setTotalPages] = useState(1);

//     const checkAuth = () => {
//         const userId = localStorage.getItem('id');
//         if (!userId) {
//             navigate('/signin');
//             return null;
//         }
//         return userId;
//     };

//     useEffect(() => {
//         const userId = checkAuth();
//         if (!userId) return;
//         fetchShops(userId, currentPage);
//     }, [currentPage, navigate]);

//     const fetchShops = async (userId, page = 1) => {
//         setIsLoading(true);
//         try {
//             const response = await fetchWithAuth(
//                 `${API_BASE}/userSpecificShop?userId=${userId}&page=${page - 1}&size=${ITEMS_PER_PAGE}`,
//                 { credentials: "include" }
//             );

//             if (!response.ok) {
//                 if (response.status === 401) {
//                     localStorage.clear();
//                     navigate('/signin');
//                     return;
//                 }
//                 throw new Error('Failed to load shops');
//             }

//             const data = await response.json();
//             setShops(data.content || []);
//             setTotalPages(data.totalPages || 1);
//         } catch (err) {
//             setError(err.message || 'Something went wrong');
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     useEffect(() => {
//         const lower = searchTerm.toLowerCase();
//         const filtered = shops.filter(shop =>
//             typeof shop.shopName === 'string' &&
//             shop.shopName.toLowerCase().includes(lower)
//         );
//         setFilteredShops(filtered);
//         if (searchTerm !== '') setCurrentPage(1);
//     }, [searchTerm, shops]);

//     const handleGenerateQR = async (shop) => {
//         const userId = checkAuth();
//         if (!userId) return;

//         try {
//             setLoadingShopId(shop.shopId);
//             setError(null);

//             const response = await fetchWithAuth(
//                 `${API_BASE}/generate?shopId=${shop.shopId}&userId=${userId}`,
//                 { credentials: "include" }
//             );

//             if (!response.ok) {
//                 if (response.status === 401) {
//                     localStorage.clear();
//                     navigate('/signin');
//                     return;
//                 }
//                 throw new Error('Failed to generate QR code');
//             }

//             const data = await response.json();
//             setQrData({
//                 qrCode: data.qrCodeImage,
//                 availablePoints: data.availableBalance,
//                 customerId: `CUST-${data.userId}`,
//                 userInfo: data.qrRawData,
//             });
//             setSelectedShop(shop);
//         } catch (err) {
//             setError(err.message || 'QR generation failed');
//         } finally {
//             setLoadingShopId(null);
//         }
//     };

//     const handleMoreDetails = (shop) => {
//         navigate(`/user/dashboard/${shop.shopId}`, { state: { shop } });
//     };

//     const handlePrevPage = () => { if (currentPage > 1) setCurrentPage(currentPage - 1); };
//     const handleNextPage = () => { if (currentPage < totalPages) setCurrentPage(currentPage + 1); };

//     // const currentShops = shops;
//     const currentShops = searchTerm ? filteredShops : shops;

//     return (
//         <div className="min-h-screen bg-[#F9FAFB] text-slate-900 font-sans antialiased">
            
//             {/* SaaS Layout Header - Matching ExploreShops */}
//             <header className="bg-white border-b border-slate-200">
//                 <div className="max-w-[1400px] mx-auto px-6 py-8">
//                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//                         <div>
//                             <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
//                                 {t('userShopList.title')}
//                             </h1>
//                             <div className="flex items-center gap-2 mt-1">
//                                 <p className="text-sm text-slate-500">
//                                     {t('userShopList.subtitle')}
//                                 </p>
//                                 <span className="hidden md:inline w-1 h-1 bg-slate-300 rounded-full mx-1" />
//                                 <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
//                                     {shops.length} Active
//                                 </span>
//                             </div>
//                         </div>

//                         {/* Production Search Bar */}
//                         <div className="relative w-full md:w-80">
//                             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
//                             <input
//                                 type="text"
//                                 value={searchTerm}
//                                 onChange={(e) => setSearchTerm(e.target.value)}
//                                 placeholder={t('userShopList.searchPlaceholder')}
//                                 className="w-full pl-10 pr-10 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-600/5 focus:border-indigo-600 transition-all outline-none"
//                             />
//                             {searchTerm && (
//                                 <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500">
//                                     <X className="w-4 h-4" />
//                                 </button>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </header>

//             <main className="max-w-[1400px] mx-auto px-6 py-8">
//                 {error && (
//                     <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-lg text-sm mb-8 flex items-center gap-2 font-medium">
//                         {error}
//                     </div>
//                 )}

//                 {isLoading ? (
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
//                         {[...Array(8)].map((_, i) => <ShopSkeleton key={i} />)}
//                     </div>
//                 ) : currentShops.length === 0 ? (
//                     /* Empty State - Matching ExploreShops */
//                     <div className="flex flex-col items-center justify-center py-24 bg-white rounded-2xl border border-slate-200">
//                         <Store className="w-12 h-12 text-slate-200 mb-4" />
//                         <h3 className="text-lg font-semibold text-slate-900">{t('userShopList.noResults.oops')}</h3>
//                         <p className="text-slate-500 text-sm mt-1">{t('userShopList.noResults.message')}</p>
//                     </div>
//                 ) : (
//                     /* Shop Grid - High Quality SaaS Cards */
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
//                         <AnimatePresence mode="popLayout">
//                             {currentShops.map((shop) => (
//                                 <motion.div
//                                     key={shop.shopId}
//                                     layout
//                                     initial={{ opacity: 0 }}
//                                     animate={{ opacity: 1 }}
//                                     className="group bg-white rounded-xl border border-slate-200 flex flex-col hover:border-slate-300 hover:shadow-md transition-all duration-200"
//                                 >
//                                     {/* Card Image Section with Protection Overlay */}
//                                     <div className="relative h-44 w-full bg-slate-50 rounded-t-xl overflow-hidden border-b border-slate-100">
//                                         {shop.logoUrl ? (
//                                             <img
//                                                 src={`${API_BASE_URL}${shop.logoUrl}`}
//                                                 alt={shop.shopName}
//                                                 className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                                             />
//                                         ) : (
//                                             <div className="w-full h-full flex items-center justify-center text-slate-200 font-bold text-4xl">
//                                                 {shop.shopName?.charAt(0)}
//                                             </div>
//                                         )}
                                        
//                                         {/* Status Badge */}
//                                         <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-0.5 bg-white/90 backdrop-blur border border-slate-200 rounded-md">
//                                             <FontAwesomeIcon icon={faCheckCircle} className="text-emerald-500 text-[10px]" />
//                                             <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{t('userShopList.visitedBadge')}</span>
//                                         </div>

//                                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80" />
//                                         <div className="absolute bottom-3 left-4 right-4">
//                                             <h2 className="text-base font-bold text-white leading-tight truncate">
//                                                 {shop.shopName}
//                                             </h2>
//                                         </div>
//                                     </div>

//                                     {/* Content Section */}
//                                     <div className="p-5 flex flex-col flex-1">
//                                         <div className="space-y-3 mb-6">
//                                             <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest">
//                                                 <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {shop.state ? `${shop.city}, ${shop.state}` : shop.city || 'N/A'}</span>
//                                                 <span className="flex items-center gap-1.5"><Globe className="w-3 h-3" /> {shop.country || 'Global'}</span>
//                                             </div>
//                                             <div className="flex items-center gap-2 text-slate-500 border-t border-slate-50 pt-3">
//                                                 <Phone className="w-3.5 h-3.5 text-slate-400" />
//                                                 <span className="text-xs font-medium">{shop.shopPhone || 'No contact'}</span>
//                                             </div>
//                                         </div>

//                                         {/* Action Footer - Split Actions */}
//                                         <div className="mt-auto pt-4 border-t border-slate-50 flex items-center gap-2">
//                                             <motion.button
//                                                 whileTap={{ scale: 0.98 }}
//                                                 onClick={() => handleGenerateQR(shop)}
//                                                 disabled={loadingShopId === shop.shopId}
//                                                 className="flex-[2] py-2 bg-indigo-600 text-white rounded-full text-xs font-bold shadow-sm hover:bg-indigo-700 disabled:bg-slate-100 disabled:text-slate-400 transition-all flex items-center justify-center gap-2"
//                                             >
//                                                 {loadingShopId === shop.shopId ? (
//                                                     <Loader2 className="w-3.5 h-3.5 animate-spin" />
//                                                 ) : (
//                                                     <><QrCode className="w-3.5 h-3.5" /> {t('userShopList.qr.button')}</>
//                                                 )}
//                                             </motion.button>
                                            
//                                             <button
//                                                 onClick={() => handleMoreDetails(shop)}
//                                                 className="flex-1 py-2.5 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-1.5"
//                                             >
//                                                 <Info className="w-3.5 h-3.5" />
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             ))}
//                         </AnimatePresence>
//                     </div>
//                 )}

//                 {/* SaaS Minimalist Pagination - Matching ExploreShops */}
//                 {totalPages > 1 && (
//                     <div className="mt-16 flex items-center justify-between border-t border-slate-200 pt-6">
//                         <p className="text-xs font-medium text-slate-500">
//                             {t('explore.pagination.showing')} <span className="text-slate-900">{currentPage}</span> {t('explore.pagination.next')} <span className="text-slate-900">{totalPages}</span>
//                         </p>
//                         <div className="flex gap-2">
//                             <button
//                                 onClick={handlePrevPage}
//                                 disabled={currentPage === 1}
//                                 className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
//                             >
//                                 <ArrowLeft className="w-4 h-4" />
//                             </button>
//                             <div className="flex gap-1">
//                                 {Array.from({ length: totalPages }, (_, i) => (
//                                     <button
//                                         key={i}
//                                         onClick={() => setCurrentPage(i + 1)}
//                                         className={`w-9 h-9 rounded-lg text-xs font-bold transition-all
//                                             ${currentPage === i + 1 ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:bg-white border border-transparent hover:border-slate-200'}`}
//                                     >
//                                         {i + 1}
//                                     </button>
//                                 ))}
//                             </div>
//                             <button
//                                 onClick={handleNextPage}
//                                 disabled={currentPage === totalPages}
//                                 className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
//                             >
//                                 <ArrowRight className="w-4 h-4" />
//                             </button>
//                         </div>
//                     </div>
//                 )}
//             </main>

//             {/* Modal Logic preserved */}
//             <QRModal
//                 shop={selectedShop}
//                 qrData={qrData}
//                 isOpen={!!selectedShop}
//                 onClose={() => {
//                     setSelectedShop(null);
//                     setQrData(null);
//                 }}
//             />
//         </div>
//     );
// }








import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRModal from './QRModal';
import {
    Loader2,
    Search,
    X,
    Store,
    MapPin,
    Phone,
    QrCode,
    Info,
    ArrowLeft,
    ArrowRight,
    Globe,
    AlertCircle,
    Compass,
    ArrowUpRight,
} from 'lucide-react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { API_BASE_URL } from '../../apiConfig';
import { fetchWithAuth } from '../../auth/fetchWithAuth';

const API_BASE = `${API_BASE_URL}/api/qrcode`;
const ITEMS_PER_PAGE = 8;

const ShopSkeleton = () => (
    <div className="bg-white rounded-xl border border-slate-200/90 p-4 flex flex-col justify-between h-[360px] animate-pulse shadow-card">
        <div>
            <div className="w-full h-40 bg-slate-100 rounded-lg mb-4" />
            <div className="h-5 bg-slate-200/80 rounded w-2/3 mb-2.5" />
            <div className="h-3.5 bg-slate-100 rounded w-1/2 mb-2" />
            <div className="h-3.5 bg-slate-100 rounded w-1/3" />
        </div>
        <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
            <div className="h-9 bg-slate-200/70 rounded-lg flex-[2]" />
            <div className="h-9 bg-slate-100 rounded-lg flex-1" />
        </div>
    </div>
);

export default function UserShopList() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [shops, setShops] = useState([]);
    const [filteredShops, setFilteredShops] = useState([]);
    const [selectedShop, setSelectedShop] = useState(null);
    const [qrData, setQrData] = useState(null);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [loadingShopId, setLoadingShopId] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(1);

    const checkAuth = () => {
        const userId = localStorage.getItem('id');
        if (!userId) {
            navigate('/signin');
            return null;
        }
        return userId;
    };

    const handleExploreShops = () => {
        navigate('/user/dashboard/explore-shops');
    };

    useEffect(() => {
        const userId = checkAuth();
        if (!userId) return;
        fetchShops(userId, currentPage);
    }, [currentPage, navigate]);

    const fetchShops = async (userId, page = 1) => {
        setIsLoading(true);
        try {
            const response = await fetchWithAuth(
                `${API_BASE}/userSpecificShop?userId=${userId}&page=${page - 1}&size=${ITEMS_PER_PAGE}`,
                { credentials: 'include' }
            );

            // if (!response.ok) {
            //     if (response.status === 401) {
            //         localStorage.clear();
            //         navigate('/signin');
            //         return;
            //     }
            //     throw new Error('Failed to load shops');
            // }

            if (response.status === 401) return;

            if (!response.ok) {
                throw new Error('Failed to load shops');
            }

            const data = await response.json();
            setShops(data.content || []);
            setTotalPages(data.totalPages || 1);
        } catch (err) {
            setError(err.message || 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const lower = searchTerm.toLowerCase();
        const filtered = shops.filter(
            (shop) =>
                typeof shop.shopName === 'string' &&
                shop.shopName.toLowerCase().includes(lower)
        );
        setFilteredShops(filtered);
        if (searchTerm !== '') setCurrentPage(1);
    }, [searchTerm, shops]);

    const handleGenerateQR = async (shop) => {
        const userId = checkAuth();
        if (!userId) return;

        try {
            setLoadingShopId(shop.shopId);
            setError(null);

            const response = await fetchWithAuth(
                `${API_BASE}/generate?shopId=${shop.shopId}&userId=${userId}`,
                { credentials: 'include' }
            );

            // if (!response.ok) {
            //     if (response.status === 401) {
            //         localStorage.clear();
            //         navigate('/signin');
            //         return;
            //     }
            //     throw new Error('Failed to generate QR code');
            // }

            if (response.status === 401) return;

            if (!response.ok) {
                throw new Error('Failed to generate QR code');
            }

            const data = await response.json();
            setQrData({
                qrCode: data.qrCodeImage,
                availablePoints: data.availableBalance,
                customerId: `CUST-${data.userId}`,
                userInfo: data.qrRawData,
            });
            setSelectedShop(shop);
        } catch (err) {
            setError(err.message || 'QR generation failed');
        } finally {
            setLoadingShopId(null);
        }
    };

    const handleMoreDetails = (shop) => {
        navigate(`/user/dashboard/${shop.shopId}`, { state: { shop } });
    };

    const handlePrevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };
    const handleNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const currentShops = searchTerm ? filteredShops : shops;

    return (
        <div className="min-h-screen bg-slate-50/80 text-slate-900 font-sans antialiased">
            {/* Page Header */}
            <header className="">
                <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                                <h1 className="text-lg font-bold tracking-tight text-slate-900">
                                    {t('userShopList.title')}
                                </h1>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50/90 border border-blue-200/75 px-3 py-0.5 text-xs font-semibold text-blue-800">
                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                                    {shops.length} Active
                                </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1">
                                {t('userShopList.subtitle')}
                            </p>
                        </div>

                        {/* Search Input */}
                        {/* <div className="relative w-full sm:max-w-sm lg:w-80">
                            <Search
                                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                                aria-hidden="true"
                            />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder={t('userShopList.searchPlaceholder')}
                                className="w-full pl-10 pr-9 py-2 bg-slate-50/70 border border-slate-200 rounded-full text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 outline-none transition-all"
                            />
                            {searchTerm && (
                                <button
                                    type="button"
                                    onClick={() => setSearchTerm('')}
                                    aria-label="Clear search"
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div> */}

                        {/* Header Actions */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">

                            {/* Search Input */}
                            <div className="relative w-full sm:max-w-sm lg:w-72">
                                <Search
                                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                                    aria-hidden="true"
                                />

                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={t('userShopList.searchPlaceholder')}
                                    className="w-full pl-10 pr-9 py-2 bg-white border border-slate-200 rounded-full text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                                />

                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchTerm('')}
                                        aria-label="Clear search"
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>

                            {/* Explore Shops Button */}
                            <button
                                type="button"
                                onClick={handleExploreShops}
                                className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-blue-600 text-white text-xs font-semibold shadow-sm hover:bg-blue-700 hover:shadow-md active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                            >
                                <Compass className="w-4 h-4" />
                                <span>Explore Shops</span>
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-2 sm:px-4 py-6 sm:py-8">
                {/* Error Banner */}
                {error && (
                    <div
                        role="alert"
                        className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-lg text-sm mb-6 flex items-center justify-between gap-3 font-medium"
                    >
                        <div className="flex items-center gap-2.5">
                            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                            <span>{error}</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setError(null)}
                            aria-label="Dismiss error"
                            className="p-1 rounded text-rose-500 hover:text-rose-700 hover:bg-rose-100/70 cursor-pointer"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                )}

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
                        {[...Array(8)].map((_, i) => (
                            <ShopSkeleton key={i} />
                        ))}
                    </div>
                // ) : currentShops.length === 0 ? (
                //     <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-lg border border-slate-200/90 text-center shadow-card">
                //         <div className="w-12 h-12 rounded bg-slate-100 flex items-center justify-center mb-3.5">
                //             <Store className="w-6 h-6 text-slate-400" aria-hidden="true" />
                //         </div>
                //         <h3 className="text-sm font-semibold text-slate-900">
                //             {t('userShopList.noResults.oops')}
                //         </h3>
                //         <p className="text-slate-500 text-xs mt-1 max-w-md">
                //             {t('userShopList.noResults.message')}
                //         </p>
                //     </div>
                // ) : (
                ) : currentShops.length === 0 ? (
                    <div className="relative overflow-hidden flex flex-col items-center justify-center py-16 sm:py-20 px-5 bg-white rounded-lg border border-slate-200 text-center shadow-sm">

                        {/* Decorative Background */}
                        <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-indigo-50/70 blur-3xl pointer-events-none" />
                        <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-blue-50/70 blur-3xl pointer-events-none" />

                        <div className="relative z-10 max-w-lg">

                            {/* Icon */}
                            <div className="w-16 h-16 mx-auto rounded bg-blue-50 border border-blue-100 flex items-center justify-center mb-5">
                                {searchTerm ? (
                                    <Search className="w-7 h-7 text-blue-600" />
                                ) : (
                                    <Store className="w-7 h-7 text-blue-600" />
                                )}
                            </div>

                            {/* Heading */}
                            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                                {searchTerm
                                    ? t('userShopList.noResults.oops')
                                    : 'No registered shops yet'}
                            </h3>

                            {/* Description */}
                            <p className="mt-2 text-xs leading-6 text-slate-500">
                                {searchTerm
                                    ? t('userShopList.noResults.message')
                                    : 'You haven’t joined any shops yet. Explore available shops, discover exciting rewards, and register with your favourite stores to start earning loyalty points.'}
                            </p>

                            {/* Explore Button - Only when there are no registered shops */}
                            {!searchTerm && (
                                <button
                                    type="button"
                                    onClick={handleExploreShops}
                                    className="mt-7 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 text-white text-xs font-semibold shadow-sm hover:bg-blue-700 hover:shadow-md active:scale-[0.98] transition-all duration-200"
                                >
                                    <Compass className="w-4 h-4" />
                                    Explore Available Shops
                                    <ArrowUpRight className="w-4 h-4" />
                                </button>
                            )}

                            {/* Supporting Text */}
                            {!searchTerm && (
                                <p className="mt-4 text-xs text-slate-400">
                                    Discover shops and start collecting rewards.
                                </p>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
                        <AnimatePresence mode="popLayout">
                            {currentShops.map((shop) => (
                                <motion.div
                                    key={shop.shopId}
                                    layout
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -4 }}
                                    transition={{ duration: 0.2 }}
                                    className="group bg-white rounded-md border border-slate-200/90 flex flex-col overflow-hidden shadow-card hover:border-slate-300 hover:shadow-card-hover transition-all duration-200"
                                >
                                    {/* Merchant Media & Status Badge */}
                                    <div className="relative h-40 w-full bg-slate-100/80 border-b border-slate-100 overflow-hidden">
                                        {shop.logoUrl ? (
                                            <img
                                                src={`${API_BASE_URL}${shop.logoUrl}`}
                                                alt={shop.shopName}
                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200/70 text-slate-400 font-bold text-3xl">
                                                {shop.shopName?.charAt(0)?.toUpperCase() || '?'}
                                            </div>
                                        )}

                                        <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white/95 backdrop-blur-xs border border-slate-200/90 rounded-full shadow-2xs">
                                            <FontAwesomeIcon
                                                icon={faCheckCircle}
                                                className="text-emerald-600 text-[9px]"
                                            />
                                            <span className="text-[9px] font-semibold text-slate-700 uppercase tracking-wider">
                                                {t('userShopList.visitedBadge')}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Merchant Details & Actions */}
                                    <div className="p-4 sm:p-5 flex flex-col flex-1">
                                        <div className="mb-3.5">
                                            <h2
                                                title={shop.shopName}
                                                className="text-sm font-semibold text-slate-900 leading-snug truncate"
                                            >
                                                {shop.shopName}
                                            </h2>

                                            <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5 text-xs text-slate-500">
                                                <span className="inline-flex items-center gap-1 font-medium truncate capitalize">
                                                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                                                    <span className="truncate">
                                                        {shop.state
                                                            ? `${shop.city}, ${shop.state}`
                                                            : shop.city || 'N/A'}
                                                    </span>
                                                </span>
                                                <span className="inline-flex items-center gap-1 font-medium text-slate-500 shrink-0">
                                                    <Globe className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                                                    <span className="capitalize">{shop.country || 'Global'}</span>
                                                </span>
                                            </div>
                                        </div>

                                        <div className="py-2.5 px-3 rounded-md bg-slate-50/90 border border-slate-100 mb-4">
                                            <div className="flex items-center justify-between gap-2 text-xs">
                                                <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                                                    <Phone className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                                                    <span>Contact</span>
                                                </span>
                                                <span className="font-semibold text-slate-700 truncate">
                                                    {shop.shopPhone || 'No contact'}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Action Footer */}
                                        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => handleGenerateQR(shop)}
                                                disabled={loadingShopId === shop.shopId}
                                                className="flex-[2] py-1.5 px-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-full text-xs font-semibold shadow-2xs transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                                            >
                                                {loadingShopId === shop.shopId ? (
                                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                ) : (
                                                    <>
                                                        <QrCode className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                                        <span className="truncate">{t('userShopList.qr.button')}</span>
                                                    </>
                                                )}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleMoreDetails(shop)}
                                                aria-label={`View details for ${shop.shopName}`}
                                                title="View details"
                                                className="flex-1 py-1.5 px-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300 rounded text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
                                            >
                                                <Info className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200/90 pt-6">
                        <p className="text-xs font-medium text-slate-500">
                            {t('explore.pagination.showing')}{' '}
                            <span className="font-semibold text-slate-900">{currentPage}</span>{' '}
                            {t('explore.pagination.next')}{' '}
                            <span className="font-semibold text-slate-900">{totalPages}</span>
                        </p>

                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={handlePrevPage}
                                disabled={currentPage === 1}
                                aria-label="Previous page"
                                className="p-2 bg-white border border-slate-200 rounded-full text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                            >
                                <ArrowLeft className="w-4 h-4" />
                            </button>

                            <div className="flex items-center gap-1">
                                {Array.from({ length: totalPages }, (_, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => setCurrentPage(i + 1)}
                                        className={`h-9 min-w-9 px-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                                            currentPage === i + 1
                                                ? 'bg-indigo-600 text-white shadow-2xs'
                                                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                                        }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={handleNextPage}
                                disabled={currentPage === totalPages}
                                aria-label="Next page"
                                className="p-2 bg-white border border-slate-200 rounded-full text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                            >
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </main>

            <QRModal
                shop={selectedShop}
                qrData={qrData}
                isOpen={!!selectedShop}
                onClose={() => {
                    setSelectedShop(null);
                    setQrData(null);
                }}
            />
        </div>
    );
}