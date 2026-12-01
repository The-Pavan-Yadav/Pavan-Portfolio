/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { PortfolioView } from './components/PortfolioView';
import { ContactView } from './components/ContactView';

type Page = 'home' | 'contact';

function getPageFromLocation(): Page {
  return window.location.pathname.replace(/\/+$/, '') === '/contact' ? 'contact' : 'home';
}

export default function App() {
  const [page, setPage] = useState<Page>(() => getPageFromLocation());
  const [skipPreloader, setSkipPreloader] = useState<boolean>(false);
  const [pendingHash, setPendingHash] = useState<string | null>(null);

  useEffect(() => {
    document.body.classList.toggle('contact-page', page === 'contact');
    document.title =
      page === 'contact'
        ? 'Let’s connect — Pavan Yadav'
        : 'Pavan Yadav — Developer & Innovator';
  }, [page]);

  useEffect(() => {
    const onPopState = () => {
      const next = getPageFromLocation();
      if (next === 'home') setSkipPreloader(true);
      setPage(next);
      setPendingHash(window.location.hash || null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openContact = () => {
    setPendingHash(null);
    window.history.pushState({}, '', '/contact');
    setPage('contact');
  };

  const backToPortfolio = (hash?: string) => {
    const targetUrl = hash ? `/${hash}` : '/';
    window.history.pushState({}, '', targetUrl);
    setSkipPreloader(true);
    setPendingHash(hash || null);
    setPage('home');
  };

  if (page === 'contact') {
    return <ContactView onBackToPortfolio={backToPortfolio} />;
  }

  return (
    <PortfolioView
      onOpenContact={openContact}
      skipPreloader={skipPreloader}
      initialHash={pendingHash}
    />
  );
}
