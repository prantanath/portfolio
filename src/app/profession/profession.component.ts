import {
  Component,
  HostListener,
  OnDestroy,
  computed,
  effect,
  inject,
  signal
} from '@angular/core';
import { DOCUMENT, NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-profession',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './profession.component.html',
  styleUrl: './profession.component.css'
})
export class ProfessionComponent implements OnDestroy {
  private document = inject(DOCUMENT);

  gradientColorClass =
    'bg-gradient-to-r from-yellow-400 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent';

  // Keep this newest first, the map reverses it automatically
  experiences: Experience[] = [
    {
      role: 'Software Engineer',
      organization: 'Rooya.ai',
      location: 'Dhaka, Bangladesh',
      period: 'Dec 2026 to Present',
      type: 'Full-time',
      current: true,
      highlights: [
        'Contributing to the development of Rooya.ai’s AI-powered fleet management and video telematics platform.',
        'Working on application features and platform workflows to support fleet monitoring, visibility, and operational efficiency.',
      ],
      tags: [ 'Vue.js', 'TypeScript', 'REST APIs' ]
    },{
      role: 'Junior Software Engineer',
      organization: 'Truck Lagbe Ltd',
      location: 'Dhaka, Bangladesh',
      period: 'Jun 2024 to Nov 2026',
      type: 'Full-time',
      current: false,
      highlights: [
        'Built GPS trajectory playback and live visualizations using Barikoi Maps for a production logistics platform, allowing users to replay and inspect spatiotemporal vehicle movement data.',
        'Developed data-intensive Angular and TypeScript features that consume RESTful and stream-based (RxJS) data, along with Chart.js dashboards for comparing operational and fleet metrics.',
        'Implemented automated invoice generation with pdfmake in live workflows, working with real transportation and fleet data at production scale.'
      ],
      tags: ['Angular', 'TypeScript', 'RxJS', 'Chart.js', 'Barikoi Maps', 'pdfmake', 'REST APIs']
    },
    {
      role: 'Graduate Teaching Assistant',
      organization: 'East West University',
      location: 'Dhaka, Bangladesh',
      period: 'Oct 2023 to Jun 2024',
      type: 'Teaching',
      highlights: [
        'Supported CSE106 Discrete Mathematics and ICE439 Engineering Ethics.',
        'Led lab sessions, graded assessments, and mentored students one-on-one.'
      ],
      tags: ['Discrete Mathematics', 'Engineering Ethics', 'Mentoring']
    },
    {
      role: 'Undergraduate Teaching Assistant',
      organization: 'East West University',
      location: 'Dhaka, Bangladesh',
      period: 'Feb 2023 to May 2023',
      type: 'Teaching',
      highlights: [
        'Assisted in CSE347 Information System Analysis and Design and CSE475 Machine Learning.'
      ],
      tags: ['Machine Learning', 'Systems Analysis and Design']
    }
  ];

  // Oldest to newest, this is what the map displays
  readonly timeline: Experience[] = [...this.experiences].reverse();

  // Starts on the newest (current) checkpoint
  selected = signal(this.timeline.length - 1);
  selectedList = computed(() => [this.timeline[this.selected()]]);

  // Bottom sheet (small screens only)
  sheetOpen = signal(false);

  // Checkpoints zigzag across the map from left (oldest) to right (newest)
  readonly points: Point[] = this.timeline.map((_, i, arr) => ({
    x: 12 + (i * 76) / Math.max(arr.length - 1, 1),
    y: i % 2 === 0 ? 68 : 32
  }));

  // One smooth curve between each pair of checkpoints
  readonly segments: string[] = this.points.slice(1).map((p, i) => {
    const a = this.points[i];
    const mx = (a.x + p.x) / 2;
    return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${p.y}, ${p.x} ${p.y}`;
  });

  constructor() {
    // Lock page scroll while the sheet is open
    effect(() => {
      this.document.body.style.overflow = this.sheetOpen() ? 'hidden' : '';
    });
  }

  select(i: number): void {
    this.selected.set(i);
    if (this.isSmallScreen()) {
      this.sheetOpen.set(true);
    }
  }

  prev(): void {
    this.selected.update(v => Math.max(0, v - 1));
  }

  next(): void {
    this.selected.update(v => Math.min(this.timeline.length - 1, v + 1));
  }

  closeSheet(): void {
    this.sheetOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeSheet();
  }

  // If the window grows to desktop size, close the sheet and release the scroll lock
  @HostListener('window:resize')
  onResize(): void {
    if (!this.isSmallScreen() && this.sheetOpen()) {
      this.closeSheet();
    }
  }

  ngOnDestroy(): void {
    this.document.body.style.overflow = '';
  }

  pad(n: number): string {
    return n < 10 ? '0' + n : '' + n;
  }

  // "Jun 2024 to Present" becomes "Jun 2024" (used as the mobile label)
  startLabel(exp: Experience): string {
    return exp.period.split(' to ')[0];
  }

  // Matches Tailwind's lg breakpoint (1024px)
  private isSmallScreen(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches;
  }
}

export interface Experience {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
}

interface Point {
  x: number; // percent of map width
  y: number; // percent of map height
}