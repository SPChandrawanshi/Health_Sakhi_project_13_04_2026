import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import LandingLayout from './layouts/LandingLayout';
import UserLayout from './layouts/UserLayout';
import AdvisorLayout from './layouts/AdvisorLayout';
import AdminLayout from './layouts/AdminLayout';
import AffiliateLayout from './layouts/AffiliateLayout';

// Public Screens
import LandingPage from './screens/LandingPage';
import LoginPage from './screens/LoginPage';
import OTPScreen from './screens/OTPScreen';

// User Screens
import UserHome from './screens/app/HomeScreen';
import UserExplore from './screens/app/ContentScreen';
import UserBooks from './screens/app/BookScreen';
import UserProfile from './screens/app/ProfileScreen';
import LearningScreen from './screens/app/LearningScreen';
import AISakhiScreen from './screens/app/AISakhiScreen';
import SessionBookingScreen from './screens/app/SessionBookingScreen';

// Advisor Screens
import AdvisorDash from './screens/advisor/AdvisorDashboard';
import AdvisorApts from './screens/advisor/AdvisorAppointments';
import UserProfilesScreen from './screens/advisor/UserProfilesScreen';
import SlotManagementScreen from './screens/advisor/SlotManagementScreen';
import AdvisorEarningsScreen from './screens/advisor/AdvisorEarningsScreen';

// Admin Screens
import UserMgmt from './screens/admin/UserManagement';
import ContentCMS from './screens/admin/ContentCMS';
import PaymentMgmt from './screens/admin/PaymentManagement';
import AdminDash from './screens/admin/AdminDashboard';
import BookCMS from './screens/admin/BookCMS';
import AdvisorCMS from './screens/admin/AdvisorCMS';
import GlobalAppointments from './screens/admin/GlobalAppointments';
import SystemAnalytics from './screens/admin/SystemAnalytics';
import CampaignCenter from './screens/admin/CampaignCenter';

// Affiliate Screens
import AffiliateDash from './screens/affiliate/AffiliateDashboard';
import LinkGenerator from './screens/affiliate/LinkGenerator';
import PartnerEarnings from './screens/affiliate/PartnerEarnings';
import MarketingAssets from './screens/affiliate/MarketingAssets';

const App = () => {
  return (
    <Routes>
      <Route element={<LandingLayout />}>
        <Route path="/" element={<LandingPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/otp" element={<OTPScreen />} />

      {/* 👤 User Web Dashboard (7 Menus) */}
      <Route path="/app" element={<UserLayout />}>
        <Route index element={<UserHome />} />
        <Route path="explore" element={<UserExplore />} />
        <Route path="learning" element={<LearningScreen />} />
        <Route path="books" element={<UserBooks />} />
        <Route path="ai-sakhi" element={<AISakhiScreen />} />
        <Route path="sessions" element={<SessionBookingScreen />} />
        <Route path="profile" element={<UserProfile />} />
      </Route>

      {/* 🧑⚕️ Advisor Web Dashboard (5 Menus) */}
      <Route path="/advisor" element={<AdvisorLayout />}>
        <Route index element={<AdvisorDash />} />
        <Route path="appointments" element={<AdvisorApts />} />
        <Route path="users" element={<UserProfilesScreen />} />
        <Route path="availability" element={<SlotManagementScreen />} />
        <Route path="earnings" element={<AdvisorEarningsScreen />} />
      </Route>

      {/* 🛠️ Admin Panel (9 Menus) */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDash />} />
        <Route path="users" element={<UserMgmt />} />
        <Route path="content" element={<ContentCMS />} />
        <Route path="books" element={<BookCMS />} />
        <Route path="advisors" element={<AdvisorCMS />} />
        <Route path="appointments" element={<GlobalAppointments />} />
        <Route path="payments" element={<PaymentMgmt />} />
        <Route path="analytics" element={<SystemAnalytics />} />
        <Route path="notifications" element={<CampaignCenter />} />
      </Route>

      {/* 💰 Affiliate Web Dashboard (4 Menus) */}
      <Route path="/affiliate" element={<AffiliateLayout />}>
        <Route index element={<AffiliateDash />} />
        <Route path="links" element={<LinkGenerator />} />
        <Route path="earnings" element={<PartnerEarnings />} />
        <Route path="assets" element={<MarketingAssets />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
