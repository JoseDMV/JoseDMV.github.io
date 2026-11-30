import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Expertise } from '../../../core/data/portfolio';
import { Icon } from '../../../shared/icon/icon';

@Component({
  selector: 'article[appExpertiseCard]',
  imports: [Icon],
  templateUrl: './expertise-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'expertise-card' },
})
export class ExpertiseCardComponent {
  readonly expertise = input.required<Expertise>();
}
