import {DestroyRef, inject, Injectable, signal} from '@angular/core';
import {fromEvent} from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {ACTIVE_SECTION_VIEWPORT_SHARE, COMPACT_HEADER_OFFSET, PAGE_BOTTOM_TOLERANCE} from './scroll-spy.config';
import {SpiedSection} from './scroll-spy.model';

// Provided by the page that owns the sections, so the scroll listener lives as long as the page
@Injectable()
export class ScrollSpyService<Id extends string = string> {
  private sections: SpiedSection<Id>[] = [];
  private readonly isCompact = signal(false);
  private readonly active = signal<Id | null>(null);

  public readonly compact = this.isCompact.asReadonly();
  public readonly activeId = this.active.asReadonly();

  constructor() {
    fromEvent(window, 'scroll', {passive: true})
      .pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() => this.update());
  }

  // sections in page order
  public observe(sections: SpiedSection<Id>[]) {
    this.sections = sections;
    this.update();
  }

  public scrollTo(id: Id) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.sections.find(section => section.id === id)?.element.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth'});
  }

  private update() {
    this.isCompact.set(window.scrollY > COMPACT_HEADER_OFFSET);
    this.active.set(this.findActive());
  }

  // at the page bottom the last section wins, even if its top has not reached the threshold
  private findActive(): Id | null {
    if (!this.sections.length) {
      return null;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - PAGE_BOTTOM_TOLERANCE) {
      return this.sections[this.sections.length - 1].id;
    }
    const threshold = window.innerHeight * ACTIVE_SECTION_VIEWPORT_SHARE;
    let activeId: Id | null = null;
    for (const section of this.sections) {
      if (section.element.getBoundingClientRect().top <= threshold) {
        activeId = section.id;
      }
    }
    return activeId;
  }
}
