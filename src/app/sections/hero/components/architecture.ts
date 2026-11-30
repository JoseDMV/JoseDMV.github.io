import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Language, translate } from '../../../core/i18n/translations';
@Component({
  selector: 'app-architecture',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <div
    class="architecture"
    role="img"
    [attr.aria-label]="
      t(
        'Illustration of a modular software architecture: connected interfaces, services, and data layers.'
      )
    "
  >
    <div class="graphic-label">
      <span class="cross">+</span> {{ t('BUILT TO CONNECT. DESIGNED TO SCALE.') }}
    </div>
    <svg viewBox="0 0 520 440" fill="none" aria-hidden="true">
      <defs>
        <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" stroke="currentColor" stroke-opacity=".07" />
        </pattern>
        <linearGradient id="face" x1="120" y1="80" x2="400" y2="330" gradientUnits="userSpaceOnUse">
          <stop stop-color="#174b43" />
          <stop offset="1" stop-color="#101e24" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stop-color="#5ee5c3" />
          <stop offset="1" stop-color="#2d7167" />
        </linearGradient>
      </defs>
      <rect width="520" height="440" fill="url(#grid)" />
      <ellipse
        cx="261"
        cy="242"
        rx="211"
        ry="118"
        stroke="currentColor"
        stroke-opacity=".13"
        stroke-dasharray="3 6"
        transform="rotate(-25 261 242)"
      />
      <ellipse
        cx="261"
        cy="242"
        rx="205"
        ry="104"
        stroke="currentColor"
        stroke-opacity=".08"
        transform="rotate(25 261 242)"
      />
      <path
        d="m260 320 0 47M123 190 69 158M397 190l55-31M260 80V46"
        stroke="url(#edge)"
        stroke-opacity=".5"
        stroke-dasharray="4 5"
      />
      <g class="architecture-layer bottom-layer">
        <path d="m260 231 137 79-137 79-137-79 137-79Z" fill="#102b2a" stroke="#376c63" />
        <path d="m123 310 137 79v-21l-137-79v21Z" fill="#122d2b" stroke="#376c63" />
        <path d="m260 389 137-79v-21l-137 79v21Z" fill="#0e211f" stroke="#376c63" />
        <path d="m165 307 95 55 95-55M183 298l77 44 77-44" stroke="#5ee5c3" stroke-opacity=".35" />
      </g>
      <g class="architecture-layer middle-layer">
        <path d="m260 153 137 79-137 79-137-79 137-79Z" fill="url(#face)" stroke="#429c87" />
        <path d="m123 232 137 79v-21l-137-79v21Z" fill="#153c34" stroke="#429c87" />
        <path d="m260 311 137-79v-21l-137 79v21Z" fill="#102a27" stroke="#429c87" />
        <path d="m190 230 70 40 70-40-70-40-70 40Z" stroke="#5ee5c3" stroke-opacity=".5" />
        <path
          d="m225 230 35 20 35-20-35-20-35 20Z"
          fill="#5ee5c3"
          fill-opacity=".12"
          stroke="#5ee5c3"
        />
      </g>
      <path
        d="M123 190v99m274-99v99M260 269v99"
        stroke="#5ee5c3"
        stroke-opacity=".25"
        stroke-dasharray="3 5"
      />
      <g class="architecture-layer top-layer">
        <path
          d="m260 74 137 79-137 79-137-79L260 74Z"
          fill="url(#face)"
          stroke="#5ee5c3"
          stroke-width="1.3"
        />
        <path
          d="m123 153 137 79v-21l-137-79v21Z"
          fill="#1d4b40"
          stroke="#5ee5c3"
          stroke-opacity=".7"
        />
        <path
          d="m260 232 137-79v-21l-137 79v21Z"
          fill="#14392f"
          stroke="#5ee5c3"
          stroke-opacity=".7"
        />
        <path
          d="m203 144 23 13-23 13m114-26-23 13 23 13m-43-42-28 58"
          stroke="#7bf5d7"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path d="m260 84 119 69" stroke="#95ffe1" stroke-opacity=".3" />
      </g>
      <circle cx="69" cy="158" r="5" fill="var(--bg)" stroke="#5ee5c3" />
      <circle cx="452" cy="159" r="5" fill="var(--bg)" stroke="#5ee5c3" />
      <circle cx="260" cy="46" r="4" fill="#5ee5c3" />
      <path
        d="M43 338h54m-27-27v54M427 64h22m-11-11v22"
        stroke="currentColor"
        stroke-opacity=".25"
      />
    </svg>
    <span class="architecture-note note-interface">{{ t('interface') }}</span><span
      class="architecture-note note-services"
      >{{ t('services') }}</span
    ><span class="architecture-note note-data">{{ t('data') }}</span>
    <div class="graphic-footer">
      <span>{{ t('MODULAR BY DESIGN') }}</span><span class="graphic-brackets">[ &lt;/&gt; ]</span>
    </div>
  </div>`,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }
      .architecture {
        position: relative;
        color: var(--muted);
        width: 100%;
        max-width: 520px;
        margin: auto;
      }
      .architecture svg {
        width: 100%;
        display: block;
        overflow: visible;
        mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
      }
      .graphic-label,
      .graphic-footer,
      .architecture-note {
        font-family: var(--mono);
        font-size: 0.65rem;
        letter-spacing: 0.08em;
      }
      .graphic-label {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 30px;
        color: var(--muted);
      }
      .cross {
        font-size: 1.5rem;
        color: var(--accent);
      }
      .graphic-footer {
        display: flex;
        justify-content: space-between;
        margin: 0 30px;
        padding-top: 15px;
        border-top: 1px solid var(--line);
      }
      .graphic-brackets {
        color: var(--accent);
      }
      .architecture-note {
        position: absolute;
        background: var(--bg);
        padding: 4px 8px;
        border: 1px solid var(--line);
        border-radius: 4px;
        font-size: 0.68rem;
        letter-spacing: 0;
      }
      .note-interface {
        top: 36%;
        right: 1%;
      }
      .note-services {
        top: 57%;
        left: 2%;
      }
      .note-data {
        bottom: 13%;
        right: 15%;
      }
      .architecture-layer {
        animation: float 7s ease-in-out infinite;
      }
      .middle-layer {
        animation-delay: -2s;
      }
      .bottom-layer {
        animation-delay: -4s;
      }
      @keyframes float {
        50% {
          transform: translateY(-7px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .architecture-layer {
          animation: none;
        }
      }
    `,
  ],
})
export class Architecture {
  readonly language = input<Language>('en');
  t(text: string) {
    return translate(text, this.language());
  }
}
