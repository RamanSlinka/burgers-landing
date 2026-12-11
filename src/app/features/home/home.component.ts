import {afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChild} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {CurrencyService} from '@core/currency/currency.service';
import {LanguageSwitchComponent} from '@layout/language-switch/language-switch.component';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {HeaderToggleComponent} from '@shared/ui/header-toggle/header-toggle.component';
import {LogoComponent} from '@shared/ui/logo/logo.component';
import {MenuToggleComponent} from '@shared/ui/menu-toggle/menu-toggle.component';
import {SiteHeaderComponent} from '@layout/site-header/site-header.component';
import {SiteNavComponent} from '@layout/site-header/site-nav/site-nav.component';
import {NgTemplateOutlet} from '@angular/common';
import {RouterLink} from '@angular/router';
import {SiteFooterComponent} from '@layout/site-footer/site-footer.component';
import {ThemeSwitchComponent} from '@layout/theme-switch/theme-switch.component';
import {ScrollSpyService} from '@core/layout/scroll-spy.service';
import {HOME_NAV_ITEMS, HomeSectionId} from './data/home-sections';
import {HeroComponent} from './hero/hero.component';
import {WhySectionComponent} from './why/why-section.component';
import {ProductsSectionComponent} from './products/products-section.component';
import {Product} from './models/product.model';
import {OrderSectionComponent} from './order/order-section/order-section.component';
import {OrderService} from './order/order.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LanguageSwitchComponent, TranslatePipe, HeaderToggleComponent, LogoComponent, MenuToggleComponent,
    SiteHeaderComponent, SiteNavComponent, HeroComponent, WhySectionComponent, ProductsSectionComponent, OrderSectionComponent,
    SiteFooterComponent, ThemeSwitchComponent, NgTemplateOutlet, RouterLink,
  ],
  providers: [ScrollSpyService, OrderService],
})
export class HomeComponent {
  public readonly menuOpen = signal(false);
  public readonly navItems = HOME_NAV_ITEMS;
  public readonly scrollSpy: ScrollSpyService<HomeSectionId> = inject(ScrollSpyService);

  public readonly currencyService = inject(CurrencyService);
  private readonly orderService = inject(OrderService);

  private readonly whySection = viewChild.required('why', {read: ElementRef<HTMLElement>});
  private readonly productsSection = viewChild.required('products', {read: ElementRef<HTMLElement>});
  private readonly orderSection = viewChild.required('order', {read: ElementRef<HTMLElement>});

  constructor() {
    this.currencyService.loadRates().pipe(takeUntilDestroyed()).subscribe();
    afterNextRender(() => this.scrollSpy.observe([
      {id: 'why', element: this.whySection().nativeElement},
      {id: 'products', element: this.productsSection().nativeElement},
      {id: 'order', element: this.orderSection().nativeElement},
    ]));
  }

  public scrollTo(section: HomeSectionId, burger?: Product) {
    this.menuOpen.set(false);
    this.scrollSpy.scrollTo(section);
    if (burger) {
      this.orderService.select(burger);
    }
  }

  public changeCurrency() {
    this.currencyService.selectNext();
  }
}
