import React, { useState } from 'react';
import { Home, Wallet, TrendingUp, Archive, Gift, CreditCard, User, ExternalLink, CheckCircle, Menu, X } from 'lucide-react';

// --- Configuration and Mock Data ---

const navItems = [
  { name: 'Home', icon: Home, active: true },
  { name: 'Portfolios', icon: Wallet },
  { name: 'Lumpamentals', icon: TrendingUp },
  { name: 'Slack Archives', icon: Archive },
  { name: 'Refer a Friend', icon: Gift },
  { name: 'Gift a subscription', icon: CreditCard },
  { name: 'Account', icon: User },
];

const infoCards = [
  {
    title: 'Get started',
    description: 'Read our getting started guide to get the most out of your Capitalmind premium subscription.',
    linkText: 'Read full post',
  },
  {
    title: 'Community',
    description: 'Join the conversation on our exclusive community on Slack for Capitalmind Premium Subscribers',
    linkText: 'Join',
  },
  {
    title: 'Visit website',
    description: 'Keep up with our latest content on our website',
    linkText: 'Visit',
  },
];

const latestPosts = [
  {
    date: 'Apr 10, 2024',
    title: 'CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund',
    summary: 'We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further increase the duration of the Gilt funds we hold. Read more...',
  },
  {
    date: 'Apr 05, 2024',
    title: 'Craftsman Automation: Poised for Growth Amid Temporary Headwinds',
    summary: 'Unlock the post by trial. Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation....',
  },
  {
    date: 'Apr 03, 2024',
    title: 'The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review',
    summary: 'FY24 brought us a $42$ gain in our Capitalmind focused portfolio, gently outperforming the Niftys $28$. Its been a bit of a rollercoaster, especially these last few months, but that’s part of the equity investing. It’s like having a compass...',
  },
  {
    date: 'Mar 27, 2024',
    title: 'A Small CAD for India, Yet Again',
    summary: 'Yet again, Indias Current Account Deficit is a mere $10$ bn in the quarter (Dec $2023$), less than levels more than a decade back, and less than $2017$-$18$ too. Why not of $GDP$? It’s not really a current account import...',
  },
  {
    date: 'Mar 25, 2024',
    title: 'Poonawalla Fincorp: One right step at a time',
    summary: 'There are some winning patterns in investing that keep repeating. One such pattern is when a big company pays a struggling company, fixes old problems, and brings in a whole lot of resources.',
  },
  {
    date: 'Mar 20, 2024',
    title: 'CM Focused: Reducing our allocation to smallcaps & increasing cash',
    summary: 'In the last few days, we have seen increased volatility in the mid and small-cap sectors. We believe that some froth has built up, and it is prudent to take some risk off the table.',
  },
];

// --- Sub-Components ---

const NavLink = ({ item, active }) => (
  <div
    // Styling adjusted for pixel-perfect match: rounded only on the left for active state
    className={`flex items-center p-3 my-1 cursor-pointer transition-colors ${
      active
        ? 'bg-gray-100 text-gray-900 font-semibold border-r-4 border-indigo-600 rounded-l-lg'
        : 'text-gray-600 hover:bg-gray-50 rounded-lg'
    }`}
  >
    <item.icon className={`w-5 h-5 mr-3 ${active ? 'text-indigo-600' : 'text-gray-500'}`} />
    <span>{item.name}</span>
  </div>
);

const InfoCard = ({ title, description, linkText }) => (
  <div className="p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow bg-white flex flex-col justify-between">
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      {/* Icon size and color adjusted to match the subtle original */}
      <ExternalLink className="w-4 h-4 text-gray-400" />
    </div>
    <p className="text-sm text-gray-600 mb-6 flex-grow">{description}</p>
    <a href="#" className="text-indigo-600 text-sm font-medium hover:text-indigo-700 transition-colors">
      {linkText} &rarr;
    </a>
  </div>
);

const PostItem = ({ post }) => (
  <div className="pb-8">
    <p className="text-xs font-medium text-gray-500 mb-1">{post.date}</p>
    <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-indigo-600 transition-colors cursor-pointer leading-snug">
      {post.title}
    </h3>
    <p className="text-sm text-gray-600 mb-3">{post.summary}</p>
    <a href="#" className="text-indigo-600 text-sm font-medium hover:text-indigo-700 transition-colors">
      Read full post
    </a>
  </div>
);


// --- Main App Component ---

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarWidthClass = 'w-64'; // Tailwind default for 256px

  // The sidebar component for both mobile and desktop
  const Sidebar = ({ widthClass }) => (
    <div className={`h-full flex flex-col bg-white border-r border-gray-200 p-4 ${widthClass}`}>
      {/* Logo/Branding */}
      <div className="flex items-center h-16 px-2 mb-6">
        <img
          src="https://placehold.co/32x32/3730a3/ffffff?text=C" // Dark indigo background for placeholder
          alt="Capitalmind Logo"
          className="w-8 h-8 rounded mr-2"
          onError={(e) => e.target.style.display = 'none'}
        />
        {/* Adjusted spacing and tracking for visual match */}
        <span className="text-lg font-bold text-gray-800 tracking-tight">capitalmind</span>
        <span className="text-xs text-indigo-600 font-semibold ml-1">premium</span>
      </div>

      {/* Navigation */}
      <nav className="flex-grow">
        {navItems.map((item) => (
          <NavLink key={item.name} item={item} active={item.active} />
        ))}
      </nav>

      {/* Footer Status - Highly detailed replication of the original's footer status area */}
      <div className="border-t border-gray-200 pt-3 mt-4">
        <div className="flex items-center text-sm px-3 py-2 rounded-lg bg-gray-50 border border-gray-100">
            {/* CMPSY text and icon are separate in the original image */}
            <div className="flex flex-col leading-none text-[10px] mr-4 text-left">
                <span className="text-gray-900 font-bold">CMPSY</span>
                <span className="text-gray-500">USER</span>
            </div>
            <div className="leading-tight flex items-center">
                <CheckCircle className="w-4 h-4 text-emerald-600 mr-2 flex-shrink-0" />
                <div className="flex flex-col leading-none text-left">
                    <p className="text-gray-900 font-semibold text-xs">Valid up to</p>
                    <p className="text-gray-500 text-[10px]">Apr 30, 2025</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 font-sans antialiased overflow-hidden">
      
      {/* Mobile Menu Button & Header (Fixed) */}
      <div className="md:hidden p-4 bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-20 flex justify-between items-center h-16">
        <div className="flex items-center">
            <span className="text-xl font-bold text-gray-800">capitalmind</span>
            <span className="text-xs text-indigo-600 font-semibold ml-1">premium</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg text-gray-600 hover:bg-gray-100">
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop Sidebar (Fixed width on desktop, part of the flex container) */}
      <aside className={`hidden md:block flex-shrink-0 ${sidebarWidthClass}`}>
        <Sidebar widthClass={sidebarWidthClass} />
      </aside>
      
      {/* Mobile Sidebar Overlay and Backdrop */}
      {isSidebarOpen && (
          // Backdrop to close sidebar
          <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
              onClick={() => setIsSidebarOpen(false)}
          ></div>
      )}
      <div 
        // Mobile sidebar positioning
        className={`fixed inset-y-0 left-0 z-40 transition-transform duration-300 ease-in-out md:hidden ${sidebarWidthClass} ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <Sidebar widthClass={sidebarWidthClass} />
      </div>


      {/* Main Content Area (Scrollable) */}
      <main className="flex-grow overflow-y-auto w-full">
        {/* Padding top is adjusted to clear the fixed mobile header. */}
        <div className={`p-6 lg:p-10 w-full pt-20 md:pt-6`}>
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Home</h1>
    
                {/* Info Cards Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  {infoCards.map((card) => (
                    <InfoCard key={card.title} {...card} />
                  ))}
                </div>
                
                <hr className="mb-8 border-gray-200" />
    
                {/* Latest Posts Section */}
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Posts</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                  {latestPosts.map((post) => (
                    <PostItem key={post.title} post={post} />
                  ))}
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;
