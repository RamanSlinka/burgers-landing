import {Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy} from '@angular/core';
import {finalize, merge, Subscription} from "rxjs";
import {FormBuilder, Validators, ReactiveFormsModule} from "@angular/forms";
import {AppService} from "../app.service";
import {LanguageService} from "../i18n/language.service";
import {TranslationKey} from "../i18n/translations";
import {CurrencyService} from "../currency/currency.service";
import {LanguageSwitchComponent} from '../language-switch/language-switch.component';
import {RouterLink} from '@angular/router';
import {TranslatePipe} from '../i18n/translate.pipe';

interface item {
  image: string;
  title: TranslationKey;
  text: TranslationKey;
  // in USD; converted to the selected currency when shown
  basePrice: number;
  grams: number
}

type Section = 'why' | 'products' | 'order';

// the header gets compact after this many pixels of scrolling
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
  imports: [LanguageSwitchComponent, ReactiveFormsModule, RouterLink, TranslatePipe]
})
export class HomeComponent implements OnInit, OnDestroy {

  form = this.fb.group({
    order: ["", Validators.required],
    name: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(NAME_PATTERN)]],
    phone: ["", [Validators.required, Validators.pattern(PHONE_PATTERN)]],
  })

  private selectedBurger: item | null = null;
  public isSending = false;
  public menuOpen = false;
  public scrolled = false;
  public activeSection: Section | null = null;

  @ViewChild('why') private whySection!: ElementRef<HTMLElement>;
  @ViewChild('products') private productsSection!: ElementRef<HTMLElement>;
  @ViewChild('order') private orderSection!: ElementRef<HTMLElement>;

  @ViewChild('orderButton') private orderButton!: ElementRef<HTMLButtonElement>;

  // keyboard focus moves into the modal as soon as it is shown
  @ViewChild('modalButton') private set modalButton(button: ElementRef<HTMLButtonElement> | undefined) {
    button?.nativeElement.focus();
  }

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
  }

  ngOnInit () {
    // the chosen burger is stored as text in the form, so rebuild it in the new language/currency
    this.subscription.add(
      merge(this.languageService.changed$, this.currencyService.changed$).subscribe(() => this.updateOrderText())
    );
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

  // the last section whose top has passed under the header; the last one also wins at the page bottom
  private findActiveSection(): Section | null {
    if (!this.whySection) {
      return null;
    }
    const sections: [Section, ElementRef<HTMLElement>][] = [
      ['why', this.whySection], ['products', this.productsSection], ['order', this.orderSection],
    ];
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      return 'order';
    }
    let active: Section | null = null;
    for (const [name, ref] of sections) {
      if (ref.nativeElement.getBoundingClientRect().top <= window.innerHeight / 3) {
        active = name;
      }
    }
    return active;
  }

  public scrollTo(target: HTMLElement, burger?: item) {
    this.menuOpen = false;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({behavior: reduceMotion ? "auto" : "smooth"});
    if (burger) {
      this.selectedBurger = burger;
      this.updateOrderText();
    }
  }

  private updateOrderText() {
    if (this.selectedBurger) {
      const burger = this.selectedBurger;
      this.form.patchValue({order: this.languageService.translate(burger.title) + ' (' + this.currencyService.format(burger.basePrice) + ')'});
    }
  }

  // drops spaces around the value and doubled spaces inside, e.g. left by autofill or copy-paste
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
      // show every field's error and move the focus to the first one to fix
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
              this.selectedBurger = null
            },
            error: () => {
              this.orderResult = {success: false, ...details}
            }
          }
        )
    }
  }

  @HostListener('document:keydown.escape')
  public closeModal() {
    if (!this.orderResult) {
      return;
    }
    this.orderResult = null;
    // focus returns to where the user was before the modal opened
    this.orderButton?.nativeElement.focus();
  }

  public changeCurrency() {
    this.currencyService.selectNext();
  }
}
