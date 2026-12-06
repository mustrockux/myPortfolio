import { Component, Suspense, lazy } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { PortfolioActionButton } from './components/PortfolioActions';

// Keep the Work grid and project details eager: opening a project must not wait
// on a new JS request. The less frequently used pages split at the route boundary.
const LazyResume = lazy(() => import('./components/Resume').then((mod) => ({ default: mod.Resume })));
const LazyProcess = lazy(() => import('./components/ProcessPage').then((mod) => ({ default: mod.ProcessPage })));
const LazyAbout = lazy(() => import('./components/WhatShapesMe').then((mod) => ({ default: mod.WhatShapesMe })));
const LazyIdeas = lazy(() => import('./components/BlogList').then((mod) => ({ default: mod.BlogList })));
const LazyArticle = lazy(() => import('./components/BlogPost').then((mod) => ({ default: mod.BlogPost })));

class RouteBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <section className="portfolio-page-start mx-auto max-w-[1200px] px-6 pb-20 sm:px-10 lg:px-16">
          <h1 className="portfolio-section-heading mb-4">This page couldn’t load</h1>
          <p className="portfolio-body-copy mb-6">Reload to try again.</p>
          <PortfolioActionButton type="button" onClick={() => window.location.reload()}>Reload page</PortfolioActionButton>
        </section>
      );
    }

    return (
      <Suspense fallback={
        <p role="status" className="portfolio-page-start portfolio-body-copy mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16">
          Loading page…
        </p>
      }>
        {this.props.children}
      </Suspense>
    );
  }
}

export function Resume() {
  return <RouteBoundary><LazyResume /></RouteBoundary>;
}

export function ProcessPage() {
  return <RouteBoundary><LazyProcess /></RouteBoundary>;
}

export function WhatShapesMe() {
  return <RouteBoundary><LazyAbout /></RouteBoundary>;
}

export function BlogList(props: ComponentProps<typeof LazyIdeas>) {
  return <RouteBoundary><LazyIdeas {...props} /></RouteBoundary>;
}

export function BlogPost(props: ComponentProps<typeof LazyArticle>) {
  return <RouteBoundary key={props.post.id}><LazyArticle {...props} /></RouteBoundary>;
}
