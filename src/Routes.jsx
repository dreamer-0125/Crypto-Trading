import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import { AuthProvider } from './contexts/AuthContext';
import Loading from "./components/Loading";

const NotFound = lazy(() => import("./pages/NotFound"));
const RiskManagement = lazy(() => import('./pages/risk-management'));
const PortfolioOverview = lazy(() => import('./pages/portfolio-overview'));
const MarketAnalysis = lazy(() => import('./pages/market-analysis'));
const TradingPerformance = lazy(() => import('./pages/trading-performance'));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Home = lazy(() => import("./pages/Home"));

const Routes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <Suspense fallback={<Loading />}>
            <ScrollToTop />
            <RouterRoutes>
              <Route path="/" element={<PortfolioOverview />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/risk-management" element={<RiskManagement />} />
              <Route path="/portfolio-overview" element={<PortfolioOverview />} />
              <Route path="/market-analysis" element={<MarketAnalysis />} />
              <Route path="/trading-performance" element={<TradingPerformance />} />
              <Route path="/home" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<NotFound />} />
            </RouterRoutes>
          </Suspense>
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default Routes;
