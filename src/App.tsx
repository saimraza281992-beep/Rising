import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Spotlight from './pages/Spotlight';
import Dashboard from './pages/Dashboard';
import MarketingKit from './pages/MarketingKit';
import Admin from './pages/Admin';
import Premium from './pages/Premium';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="spotlight/:id" element={<Spotlight />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="marketing-kit" element={<MarketingKit />} />
          <Route path="admin" element={<Admin />} />
          <Route path="premium" element={<Premium />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
