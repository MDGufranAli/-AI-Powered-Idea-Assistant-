import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import IdeaAssistantPage from './pages/IdeaAssistantPage';
import AnalyticsPage from './pages/AnalyticsPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<IdeaAssistantPage />} />
        <Route path="/idea-assistant" element={<IdeaAssistantPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
