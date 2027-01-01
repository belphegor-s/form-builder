import { lazy, Suspense } from 'react';
import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import FormListPage from './FormListPage';
import { Notice } from './Page';

// The builder and the table are large, so each loads only when opened.
const SurveyCreatorPage = lazy(() => import('./SurveyCreatorPage'));
const SurveyPage = lazy(() => import('./SurveyPage'));
const AnalyticsPage = lazy(() => import('./AnalyticsPage'));

// Keyed by form, so moving between two forms starts the builder fresh.
const Editor = () => <SurveyCreatorPage key={useParams().id} />;

const Loading = () => (
  <div className="app grid min-h-dvh place-items-center bg-desk text-muted" role="status">
    Opening…
  </div>
);

const NotFound = () => (
  <Notice
    title="There’s no page here"
    action={
      <Link to="/" className="btn btn-main">
        See all forms
      </Link>
    }
  >
    The address may be mistyped, or the page has moved.
  </Notice>
);

export default function App() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<FormListPage />} />
          <Route path="/forms" element={<Navigate to="/" replace />} />
          <Route path="/forms/create/:id" element={<Editor />} />
          <Route path="/forms/edit/:id" element={<Editor />} />
          <Route path="/forms/:id" element={<SurveyPage />} />
          <Route path="/analytics/:id" element={<AnalyticsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Toaster position="bottom-center" toastOptions={{ style: { fontFamily: 'var(--font-app)', background: '#16242e', color: '#fff' } }} />
    </>
  );
}
