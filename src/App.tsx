import { Suspense, lazy } from 'react';
import Header from './components/Header';
import Intro from './components/Intro';
import Projects from './sections/projects/Projects';
import Skills from './sections/skills/Skills';

const Valentine = lazy(() => import('./sections/valentine/Valentine'));

export default function App() {
  const path = window.location.pathname.toLowerCase();

  // GitHub Pages is case-sensitive and serves 404.html (this app) for e.g. /CV.pdf
  if (path === '/cv.pdf' || path === '/resume.pdf') {
    window.location.replace('/cv.pdf');
    return null;
  }

  if (path === '/valentine') {
    return (
      <Suspense fallback={null}>
        <Valentine />
      </Suspense>
    );
  }

  return (
    <>
      <Header />
      <Intro />
      <Projects />
      <Skills />
    </>
  );
}
