import { Component, Suspense, lazy } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { PortfolioActionButton } from './components/PortfolioActions';

// Keep the Work grid and project details eager: opening a project must not wait
// on a new JS request. The less frequently used pages split at the route boundary.
const LazyResume = lazy(() => import('./components/Resume').then((mod) => ({ default: mod.Resume })));
const LazyProcess = lazy(() => import('./components/ProcessPage').then((mod) => ({ default: mod.ProcessPage })));
const LazyExperiments = lazy(() => import('./components/ExperimentsPage').then((mod) => ({ default: mod.ExperimentsPage })));
const LazyAgenticExperience = lazy(() => import('./components/AgenticExperiencePage').then((mod) => ({ default: mod.AgenticExperiencePage })));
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
        <section className="portfolio-page-start portfolio-second-level">
          <h1 className="portfolio-section-heading mb-4">This page couldn’t load</h1>
          <p className="portfolio-body-copy mb-6">Reload to try again.</p>
          <PortfolioActionButton type="button" onClick={() => window.location.reload()}>Reload page</PortfolioActionButton>
        </section>
      );
    }

    return (
      <Suspense fallback={
        <p role="status" className="portfolio-page-start portfolio-second-level portfolio-body-copy">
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

export function ExperimentsPage(props: ComponentProps<typeof LazyExperiments>) {
  return <RouteBoundary><LazyExperiments {...props} /></RouteBoundary>;
}

export function AgenticExperiencePage() {
  return <RouteBoundary><LazyAgenticExperience /></RouteBoundary>;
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
