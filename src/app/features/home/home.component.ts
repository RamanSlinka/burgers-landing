import {afterNextRender, Component, ElementRef, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, effect, inject, signal} from '@angular/core';
import {finalize, Subscription} from "rxjs";
import {FormBuilder, Validators, ReactiveFormsModule} from "@angular/forms";
import {AppService} from "../../app.service";
import {LanguageService} from "@core/i18n/language.service";
import {TranslationKey} from "@core/i18n/translations";
import {CurrencyService} from "@core/currency/currency.service";
import {LanguageSwitchComponent} from '../../language-switch/language-switch.component';
import {RouterLink} from '@angular/router';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {ButtonComponent} from '@shared/ui/button/button.component';
import {HeaderToggleComponent} from '@shared/ui/header-toggle/header-toggle.component';
import {LogoComponent} from '@shared/ui/logo/logo.component';
import {ModalComponent} from '@shared/ui/modal/modal.component';
import {SectionComponent} from '@shared/ui/section/section.component';
import {MenuToggleComponent} from '@shared/ui/menu-toggle/menu-toggle.component';
import {SiteHeaderComponent} from '@layout/site-header/site-header.component';
import {SiteNavComponent} from '@layout/site-header/site-nav/site-nav.component';
import {ScrollSpyService} from '@core/layout/scroll-spy.service';
import {HOME_NAV_ITEMS, HomeSectionId} from './data/home-sections';
import {HeroComponent} from './hero/hero.component';
import {WhySectionComponent} from './why/why-section.component';
import {ProductsSectionComponent} from './products/products-section.component';
import {Product} from './models/product.model';

// letters of any alphabet; words may be joined by a single space, hyphen or apostrophe
const NAME_PATTERN = /^\p{L}+(?:[ '’-]\p{L}+)*$/u;

// optional leading +, then 9–15 digits that may be separated by spaces, hyphens or brackets
const PHONE_PATTERN = /^\+?(?:[\s()-]*\d){9,15}[\s()-]*$/;

type OrderField = 'order' | 'name' | 'phone';

// message for each validator error, checked in this order
const FIELD_ERRORS: Record<OrderField, [string, TranslationKey][]> = {
  order: [['required', 'validation.order.required']],
  name: [
    ['required', 'validation.name.required'],
    ['minlength', 'validation.name.minlength'],
    ['maxlength', 'validation.name.maxlength'],
    ['pattern', 'validation.name.pattern'],
  ],
  phone: [
    ['required', 'validation.phone.required'],
    ['pattern', 'validation.phone.pattern'],
  ],
};

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    LanguageSwitchComponent, ReactiveFormsModule, RouterLink, TranslatePipe,
    ButtonComponent, HeaderToggleComponent, LogoComponent, ModalComponent, SectionComponent,
    MenuToggleComponent, SiteHeaderComponent, SiteNavComponent, HeroComponent, WhySectionComponent, ProductsSectionComponent,
  ],
  providers: [ScrollSpyService]
})
export class HomeComponent implements OnInit, OnDestroy {

  form = this.fb.group({
    order: ["", Validators.required],
    name: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(NAME_PATTERN)]],
    phone: ["", [Validators.required, Validators.pattern(PHONE_PATTERN)]],
  })

  private selectedBurger = signal<Product | null>(null);
  public isSending = false;
  public readonly menuOpen = signal(false);
  public readonly navItems = HOME_NAV_ITEMS;
  public readonly scrollSpy: ScrollSpyService<HomeSectionId> = inject(ScrollSpyService);

  @ViewChild('why', {read: ElementRef}) private whySection!: ElementRef<HTMLElement>;
  @ViewChild('products', {read: ElementRef}) private productsSection!: ElementRef<HTMLElement>;
  @ViewChild('order', {read: ElementRef}) private orderSection!: ElementRef<HTMLElement>;

  @ViewChild('orderButton', {read: ElementRef}) private orderButton!: ElementRef<HTMLButtonElement>;

  private subscription = new Subscription();
  public orderResult: { success: boolean, order: string, name: string, phone: string } | null = null;

  constructor(private fb: FormBuilder, private appService: AppService, public languageService: LanguageService,
              public currencyService: CurrencyService) {
    // the form keeps the burger as text, so it is rebuilt when the language or currency changes
    effect(() => this.updateOrderText());
    afterNextRender(() => this.scrollSpy.observe([
      {id: 'why', element: this.whySection.nativeElement},
      {id: 'products', element: this.productsSection.nativeElement},
      {id: 'order', element: this.orderSection.nativeElement},
    ]));
  }

  ngOnInit () {
    this.subscription.add(this.currencyService.loadRates().subscribe());
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  public scrollTo(section: HomeSectionId, burger?: Product) {
    this.menuOpen.set(false);
    this.scrollSpy.scrollTo(section);
    if (burger) {
      this.selectedBurger.set(burger);
    }
  }

  private updateOrderText() {
    const burger = this.selectedBurger();
    if (burger) {
      this.form.patchValue({order: this.languageService.translate(burger.title) + ' (' + this.currencyService.format(burger.basePrice) + ')'});
    }
  }

  // autofill and copy-paste leave extra spaces
  public normalize(field: 'name' | 'phone') {
    const control = this.form.controls[field];
    const value = control.value ?? '';
    const normalized = value.trim().replace(/\s+/g, ' ');
    if (normalized !== value) {
      control.setValue(normalized);
    }
  }

  // errors appear once the user leaves the field (or submits), not while still typing
  public errorKey(field: OrderField): TranslationKey | null {
    const control = this.form.controls[field];
    if (control.valid || !control.touched) {
      return null;
    }
    const error = FIELD_ERRORS[field].find(([name]) => control.hasError(name));
    return error ? error[1] : null;
  }

  public confirmOrder() {
    // Enter submits without leaving the field, so the blur cleanup may not have run yet
    this.normalize('name');
    this.normalize('phone');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const firstInvalid = (['order', 'name', 'phone'] as OrderField[]).find(field => this.form.controls[field].invalid);
      const ids: Record<OrderField, string> = {order: 'burger', name: 'name', phone: 'phone'};
      if (firstInvalid) {
        document.getElementById(ids[firstInvalid])?.focus();
      }
      return;
    }
    if (!this.isSending) {
      // copied before the form is reset, so the modal can show who ordered what
      const value = this.form.getRawValue();
      const details = {order: value.order ?? '', name: value.name ?? '', phone: value.phone ?? ''};
      // after Enter a field still has focus; leaving it now keeps its blur from marking
      // the field touched again after the reset, when the modal takes the focus
      (document.activeElement as HTMLElement | null)?.blur();
      this.isSending = true;
      this.appService.sendOrder(this.form.getRawValue())
        .pipe(finalize(() => this.isSending = false))
        .subscribe(
          {
            next: () => {
              this.orderResult = {success: true, ...details}
              this.form.reset()
              this.selectedBurger.set(null)
            },
            error: () => {
              this.orderResult = {success: false, ...details}
            }
          }
        )
    }
  }

  public closeModal() {
    this.orderResult = null;
    this.orderButton?.nativeElement.focus();
  }

  public changeCurrency() {
    this.currencyService.selectNext();
  }
}
