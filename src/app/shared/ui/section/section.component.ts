import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
  selector: 'section[appSection]',
  templateUrl: './section.component.html',
  styleUrl: './section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionComponent {
  public readonly heading = input.required<string>();
}
