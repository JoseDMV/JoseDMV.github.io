import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'div[appTagList]',
  template: '@for(tag of tags(); track tag){<span>{{tag}}</span>}',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'tags' },
})
export class TagListComponent {
  readonly tags = input.required<readonly string[]>();
}
