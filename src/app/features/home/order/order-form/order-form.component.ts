import {ChangeDetectionStrategy, Component, effect, ElementRef, inject, viewChild} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {TranslatePipe} from '@core/i18n/translate.pipe';
import {TranslationKey} from '@core/i18n/translations';
import {fieldErrorKey, normalizeSpaces} from '@shared/helpers/form.helpers';
import {ButtonComponent} from '@shared/ui/button/button.component';
import {FormFieldComponent} from '@shared/ui/form-field/form-field.component';
import {ORDER_FORM_FIELDS} from '../order-form.config';
import {OrderField} from '../order.model';
import {OrderService} from '../order.service';
import {NAME_MAX_LENGTH, NAME_MIN_LENGTH, NAME_PATTERN, ORDER_FIELD_ERRORS, PHONE_PATTERN} from '../validation.constants';

@Component({
  selector: 'app-order-form',
  templateUrl: './order-form.component.html',
  styleUrl: './order-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, TranslatePipe, ButtonComponent, FormFieldComponent],
})
export class OrderFormComponent {
  protected readonly orderService = inject(OrderService);
  protected readonly fields = ORDER_FORM_FIELDS;

  protected readonly form = inject(FormBuilder).nonNullable.group({
    order: ['', Validators.required],
    name: ['', [Validators.required, Validators.minLength(NAME_MIN_LENGTH), Validators.maxLength(NAME_MAX_LENGTH), Validators.pattern(NAME_PATTERN)]],
    phone: ['', [Validators.required, Validators.pattern(PHONE_PATTERN)]],
  });

  private readonly submitButton = viewChild.required<string, ElementRef<HTMLButtonElement>>('submitButton', {read: ElementRef});

  constructor() {
    effect(() => this.form.controls.order.setValue(this.orderService.orderText()));
  }

  public focusSubmit() {
    this.submitButton().nativeElement.focus();
  }

  protected errorKey(field: OrderField): TranslationKey | null {
    return fieldErrorKey(this.form.controls[field], ORDER_FIELD_ERRORS[field]);
  }

  protected normalize(field: OrderField) {
    const control = this.form.controls[field];
    const normalized = normalizeSpaces(control.value);
    if (normalized !== control.value) {
      control.setValue(normalized);
    }
  }

  protected submit() {
    this.fields.filter(field => field.normalize).forEach(field => this.normalize(field.name));
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const firstInvalid = this.fields.find(field => this.form.controls[field.name].invalid);
      if (firstInvalid) {
        document.getElementById(firstInvalid.id)?.focus();
      }
      return;
    }
    if (this.orderService.isSending()) {
      return;
    }
    (document.activeElement as HTMLElement | null)?.blur();
    this.orderService.submit(this.form.getRawValue()).subscribe(success => {
      if (success) {
        this.form.reset();
      }
    });
  }
}
