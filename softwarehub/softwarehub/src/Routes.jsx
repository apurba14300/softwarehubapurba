import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import SoftwareDetailPage from './pages/software-detail-page';
import CategoryLandingPages from './pages/category-landing-pages';
import SearchResults from './pages/search-results';
import UserDashboard from './pages/user-dashboard';
import CommunityReviews from './pages/community-reviews';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CategoryLandingPages />} />
        <Route path="/software-detail-page" element={<SoftwareDetailPage />} />
        <Route path="/category-landing-pages" element={<CategoryLandingPages />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/community-reviews" element={<CommunityReviews />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
