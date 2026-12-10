import {Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, effect, signal} from '@angular/core';
import {finalize, Subscription} from "rxjs";
import {FormBuilder, Validators, ReactiveFormsModule} from "@angular/forms";
import {AppService} from "../app.service";
import {LanguageService} from "@core/i18n/language.service";
import {TranslationKey} from "@core/i18n/translations";
import {CurrencyService} from "@core/currency/currency.service";
import {PricePipe} from "@shared/pipes/price.pipe";
import {LanguageSwitchComponent} from '../language-switch/language-switch.component';
import {RouterLink} from '@angular/router';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {ButtonComponent} from '@shared/ui/button/button.component';
import {HeaderToggleComponent} from '@shared/ui/header-toggle/header-toggle.component';
import {IconComponent} from '@shared/ui/icon/icon.component';
import {LogoComponent} from '@shared/ui/logo/logo.component';
import {ModalComponent} from '@shared/ui/modal/modal.component';
import {SectionComponent} from '@shared/ui/section/section.component';

interface item {
  image: string;
  title: TranslationKey;
  text: TranslationKey;
  // in USD; converted to the selected currency when shown
  basePrice: number;
  grams: number
}

type Section = 'why' | 'products' | 'order';

const SCROLLED_OFFSET = 40;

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
    LanguageSwitchComponent, ReactiveFormsModule, RouterLink, TranslatePipe, PricePipe,
    ButtonComponent, HeaderToggleComponent, IconComponent, LogoComponent, ModalComponent, SectionComponent,
  ]
})
export class HomeComponent implements OnInit, OnDestroy {

  form = this.fb.group({
    order: ["", Validators.required],
    name: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(NAME_PATTERN)]],
    phone: ["", [Validators.required, Validators.pattern(PHONE_PATTERN)]],
  })

  private selectedBurger = signal<item | null>(null);
  public isSending = false;
  public menuOpen = false;
  public scrolled = false;
  public activeSection: Section | null = null;

  @ViewChild('why', {read: ElementRef}) private whySection!: ElementRef<HTMLElement>;
  @ViewChild('products', {read: ElementRef}) private productsSection!: ElementRef<HTMLElement>;
  @ViewChild('order', {read: ElementRef}) private orderSection!: ElementRef<HTMLElement>;

  @ViewChild('orderButton', {read: ElementRef}) private orderButton!: ElementRef<HTMLButtonElement>;

  private subscription = new Subscription();
  public orderResult: { success: boolean, order: string, name: string, phone: string } | null = null;

  public productsDataLocal: item [] = [
    {
      image: "1.webp",
      title: 'burger.1.title',
      text: 'burger.1.text',
      basePrice: 8,
      grams: 360
    },
    {
      image: "2.webp",
      title: 'burger.2.title',
      text: 'burger.2.text',
      basePrice: 9,
      grams: 390
    },
    {
      image: "3.webp",
      title: 'burger.3.title',
      text: 'burger.3.text',
      basePrice: 10,
      grams: 420
    },
    {
      image: "4.webp",
      title: 'burger.4.title',
      text: 'burger.4.text',
      basePrice: 7,
      grams: 320
    },
    {
      image: "5.webp",
      title: 'burger.5.title',
      text: 'burger.5.text',
      basePrice: 8,
      grams: 360
    },
    {
      image: "6.webp",
      title: 'burger.6.title',
      text: 'burger.6.text',
      basePrice: 10,
      grams: 410
    },
    {
      image: "7.webp",
      title: 'burger.7.title',
      text: 'burger.7.text',
      basePrice: 8,
      grams: 290
    },
    {
      image: "8.webp",
      title: 'burger.8.title',
      text: 'burger.8.text',
      basePrice: 7,
      grams: 360
    },
    {
      image: "9.webp",
      title: 'burger.9.title',
      text: 'burger.9.text',
      basePrice: 11,
      grams: 420
    },
    {
      image: "10.webp",
      title: 'burger.10.title',
      text: 'burger.10.text',
      basePrice: 9,
      grams: 310
    },
    {
      image: "11.webp",
      title: 'burger.11.title',
      text: 'burger.11.text',
      basePrice: 8,
      grams: 330
    },
    {
      image: "12.webp",
      title: 'burger.12.title',
      text: 'burger.12.text',
      basePrice: 9,
      grams: 370
    },
    {
      image: "13.webp",
      title: 'burger.13.title',
      text: 'burger.13.text',
      basePrice: 12,
      grams: 290
    },
    {
      image: "14.webp",
      title: 'burger.14.title',
      text: 'burger.14.text',
      basePrice: 13,
      grams: 310
    },
    {
      image: "15.webp",
      title: 'burger.15.title',
      text: 'burger.15.text',
      basePrice: 16,
      grams: 330
    },
    {
      image: "16.webp",
      title: 'burger.16.title',
      text: 'burger.16.text',
      basePrice: 13,
      grams: 290
    },
    {
      image: "17.webp",
      title: 'burger.17.title',
      text: 'burger.17.text',
      basePrice: 14,
      grams: 310
    },
    {
      image: "18.webp",
      title: 'burger.18.title',
      text: 'burger.18.text',
      basePrice: 15,
      grams: 330
    },
  ]

  constructor(private fb: FormBuilder, private appService: AppService, public languageService: LanguageService,
              public currencyService: CurrencyService) {
    // the form keeps the burger as text, so it is rebuilt when the language or currency changes
    effect(() => this.updateOrderText());
  }

  ngOnInit () {
    this.subscription.add(this.currencyService.loadRates().subscribe());
    this.onScroll();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  @HostListener('window:scroll')
  public onScroll() {
    this.scrolled = window.scrollY > SCROLLED_OFFSET;
    this.activeSection = this.findActiveSection();
  }

  // at the page bottom the last section wins, even if its top has not reached the threshold
  private findActiveSection(): Section | null {
    if (!this.whySection) {
      return null;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      return 'order';
    }
    let active: Section | null = null;
    for (const [name, ref] of this.sections()) {
      if (ref.nativeElement.getBoundingClientRect().top <= window.innerHeight / 3) {
        active = name;
      }
    }
    return active;
  }

  private sections(): [Section, ElementRef<HTMLElement>][] {
    return [['why', this.whySection], ['products', this.productsSection], ['order', this.orderSection]];
  }

  public scrollTo(section: Section, burger?: item) {
    this.menuOpen = false;
    const target = this.sections().find(([name]) => name === section)![1].nativeElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({behavior: reduceMotion ? "auto" : "smooth"});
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
