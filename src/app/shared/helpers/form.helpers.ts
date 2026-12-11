import {AbstractControl} from '@angular/forms';

export type FieldErrorMessages<Message> = readonly (readonly [validator: string, message: Message])[];

export function fieldErrorKey<Message>(control: AbstractControl, messages: FieldErrorMessages<Message>): Message | null {
  if (control.valid || !control.touched) {
    return null;
  }
  return messages.find(([validator]) => control.hasError(validator))?.[1] ?? null;
}

export function normalizeSpaces(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}
