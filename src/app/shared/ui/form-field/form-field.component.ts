import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
  selector: 'app-form-field',
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.invalid]': '!!error()',
  },
})
export class FormFieldComponent {
  public readonly errorId = input.required<string>();
  public readonly error = input<string | null>(null);
}
