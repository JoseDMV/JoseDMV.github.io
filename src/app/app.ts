import { BackToTopComponent } from './shared/back-to-top/back-to-top';
import { AskDavidComponent } from './shared/ask-david/ask-david';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from './layout/header/header';
import { FooterComponent } from './layout/footer/footer';
import { AboutComponent } from './sections/about/about';
import { CareerHighlightsComponent } from './sections/career-highlights/career-highlights';
import { ContactComponent } from './sections/contact/contact';
import { EducationComponent } from './sections/education/education';
import { ExperienceComponent } from './sections/experience/experience';
import { HeroComponent } from './sections/hero/hero';
import { ProjectsComponent } from './sections/projects/projects';
import { SkillsComponent } from './sections/skills/skills';
import { ResumeDialogComponent } from './shared/resume-dialog/resume-dialog';
import { SkipLinkComponent } from './shared/skip-link/skip-link';

@Component({
  selector: 'app-root',
  imports: [
    AskDavidComponent,
    BackToTopComponent,
    HeaderComponent,
    FooterComponent,
    AboutComponent,
    CareerHighlightsComponent,
    ContactComponent,
    EducationComponent,
    ExperienceComponent,
    HeroComponent,
    ProjectsComponent,
    SkillsComponent,
    ResumeDialogComponent,
    SkipLinkComponent,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
