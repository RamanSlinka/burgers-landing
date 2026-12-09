import { Component } from '@angular/core';
import {FormBuilder, Validators} from "@angular/forms";
import {AppService} from "../app.service";
import {LanguageService} from "../i18n/language.service";
import {TranslationKey} from "../i18n/translations";
import {currencies, CurrencyService} from "../currency/currency.service";


interface item {
  image: string;
  title: TranslationKey;
  text: TranslationKey;
  price: number;
  basePrice: number;
  grams: number
}

const CURRENCY_STORAGE_KEY = 'currency';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {


  form = this.fb.group({
    order: ["", Validators.required],
    name: ["", Validators.required],
    phone: ["", Validators.required],
  })

  public currency = '$';

  // burger chosen for the order form; its text is rebuilt when language or currency changes
  private selectedBurger: item | null = null;

  public productsData: any =[]

  public productsDataLocal: item [] = [
    {
      image: "1.png",
      title: 'burger.1.title',
      text: 'burger.1.text',
      price: 8,
      basePrice: 8,
      grams: 360
    },
    {
      image: "2.png",
      title: 'burger.2.title',
      text: 'burger.2.text',
      price: 9,
      basePrice: 9,
      grams: 390
    },
    {
      image: "3.png",
      title: 'burger.3.title',
      text: 'burger.3.text',
      price: 10,
      basePrice: 10,
      grams: 420
    },
    {
      image: "4.png",
      title: 'burger.4.title',
      text: 'burger.4.text',
      price: 7,
      basePrice: 7,
      grams: 320
    },
    {
      image: "5.png",
      title: 'burger.5.title',
      text: 'burger.5.text',
      price: 8,
      basePrice: 8,
      grams: 360
    },
    {
      image: "6.png",
      title: 'burger.6.title',
      text: 'burger.6.text',
      price: 10,
      basePrice: 10,
      grams: 410
    },
    {
      image: "7.png",
      title: 'burger.7.title',
      text: 'burger.7.text',
      price: 8,
      basePrice: 8,
      grams: 290
    },
    {
      image: "8.png",
      title: 'burger.8.title',
      text: 'burger.8.text',
      price: 7,
      basePrice: 7,
      grams: 360
    },
    {
      image: "9.png",
      title: 'burger.9.title',
      text: 'burger.9.text',
      price: 11,
      basePrice: 11,
      grams: 420
    },
    {
      image: "10.png",
      title: 'burger.10.title',
      text: 'burger.10.text',
      price: 9,
      basePrice: 9,
      grams: 310
    },
    {
      image: "11.png",
      title: 'burger.11.title',
      text: 'burger.11.text',
      price: 8,
      basePrice: 8,
      grams: 330
    },
    {
      image: "12.png",
      title: 'burger.12.title',
      text: 'burger.12.text',
      price: 9,
      basePrice: 9,
      grams: 370
    },
    {
      image: "13.png",
      title: 'burger.13.title',
      text: 'burger.13.text',
      price: 12,
      basePrice: 12,
      grams: 290
    },
    {
      image: "14.png",
      title: 'burger.14.title',
      text: 'burger.14.text',
      price: 13,
      basePrice: 13,
      grams: 310
    },
    {
      image: "15.png",
      title: 'burger.15.title',
      text: 'burger.15.text',
      price: 16,
      basePrice: 16,
      grams: 330
    },
    {
      image: "16.png",
      title: 'burger.16.title',
      text: 'burger.16.text',
      price: 13,
      basePrice: 13,
      grams: 290
    },
    {
      image: "17.png",
      title: 'burger.17.title',
      text: 'burger.17.text',
      price: 14,
      basePrice: 14,
      grams: 310
    },
    {
      image: "18.png",
      title: 'burger.18.title',
      text: 'burger.18.text',
      price: 15,
      basePrice: 15,
      grams: 330
    },
  ]

  constructor(private fb: FormBuilder, private appService: AppService, public languageService: LanguageService,
              private currencyService: CurrencyService) {
  }

  ngOnInit () {
    this.setCurrency(this.getSavedCurrency() ?? this.languageService.defaultCurrency)
    this.currencyService.loadRates().subscribe(() => this.setCurrency(this.currency))
    this.appService.getOrder().subscribe(data => this.productsData = data)
  }

  public scrollTo(target: HTMLElement, burger?: item) {
    target.scrollIntoView({behavior: "smooth"});
    if (burger) {
      this.selectedBurger = burger;
      this.updateOrderText();
    }
  }

  private updateOrderText() {
    if (this.selectedBurger) {
      const burger = this.selectedBurger;
      this.form.patchValue({order: this.languageService.translate(burger.title) + ' (' + burger.price + ' ' + this.currency + ')'});
    }
  }

  public confirmOrder() {
    if (this.form.valid) {
      this.appService.sendOrder(this.form.value)
        .subscribe(
          {
            next: (response: any) => {
              alert(response.message)
              this.form.reset()
              this.selectedBurger = null
            },
            error: (response) => {
              alert(response.error.message)
            }
          }
        )
    }
  }

  public changeLanguage () {
    this.languageService.toggleLanguage()
    this.setCurrency(this.languageService.defaultCurrency)
  }

  public changeCurrency() {
    const index = currencies.findIndex(item => item.symbol === this.currency);
    this.setCurrency(currencies[(index + 1) % currencies.length].symbol);
  }

  private setCurrency(symbol: string) {
    const currency = currencies.find(item => item.symbol === symbol) ?? currencies[0];
    this.currency = currency.symbol;
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency.symbol);
    } catch {
    }

    const rate = this.currencyService.rate(currency);
    this.productsDataLocal.forEach((item: item) => {
      item.price = +(item.basePrice * rate).toFixed(1)
    })
    this.updateOrderText()
  }

  private getSavedCurrency(): string | null {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (currencies.some(item => item.symbol === saved)) {
        return saved;
      }
    } catch {
    }
    return null;
  }
}
