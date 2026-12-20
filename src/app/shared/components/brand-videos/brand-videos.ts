import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { EnquiryService } from '../../../core/services/enquiry.service';
import { ProductService } from '../../../core/services/product.service';

interface VideoChapter {
  timeLabel: string;
  headline: string;
  detail: string;
  frame: string;
}

interface BrandVideo {
  id: string;
  brand: string;
  brandBadgeClass: string;
  title: string;
  subtitle: string;
  durationSec: number;
  durationText: string;
  productId: string;
  thumbnail: string;
  chapters: VideoChapter[];
}

const BRAND_VIDEOS_DATA: BrandVideo[] = [
  {
    id: 'lg-ai-dual-inverter-film',
    brand: 'LG',
    brandBadgeClass: 'bg-[#B91C1C] text-white',
    title: 'LG AI DUAL Inverter 5-Star AC',
    subtitle: 'Smart room sensing & 54°C extreme Indore summer cooling',
    durationSec: 48,
    durationText: '0:48',
    productId: 'air-conditioners-lg-1',
    thumbnail: '/assets/images/slider_ac_summer_fest_1796964816323.jpg',
    chapters: [
      {
        timeLabel: '0:00',
        headline: 'AI Convertible 6-in-1 Cooling',
        detail: 'Sensors auto-adjust compressor capacity from 40% to 110% to slash electricity bills.',
        frame: '/assets/images/slider_ac_summer_fest_1796964816323.jpg'
      },
      {
        timeLabel: '0:16',
        headline: '100% Ocean Black Copper Fins',
        detail: 'Heavy-duty anti-corrosive copper tubes built for peak Central India heat waves.',
        frame: '/assets/images/product_split_ac_studio_1796964816533.jpg'
      },
      {
        timeLabel: '0:32',
        headline: 'Whisper-Quiet 26dB Comfort',
        detail: 'Anti-virus HD filtration & stabilizer-free operation right out of the box.',
        frame: '/assets/images/hero_summer_ac_deals_1796963728732.jpg'
      }
    ]
  },
  {
    id: 'sony-bravia-4k-cinema-film',
    brand: 'Sony',
    brandBadgeClass: 'bg-[#1C1917] text-white border border-white/25',
    title: 'Sony Bravia 4K Google TV Film',
    subtitle: 'X1 4K HDR Processor & Dolby Audio home cinema experience',
    durationSec: 54,
    durationText: '0:54',
    productId: 'led-tvs-sony-1',
    thumbnail: '/assets/images/slider_smart_tv_home_theatre_1796964817272.jpg',
    chapters: [
      {
        timeLabel: '0:00',
        headline: '4K HDR X1 Picture Engine',
        detail: 'Upscaling every DTH & OTT stream into sharp, natural 4K clarity.',
        frame: '/assets/images/slider_smart_tv_home_theatre_1796964817272.jpg'
      },
      {
        timeLabel: '0:18',
        headline: 'Frameless Ultra-Slim Design',
        detail: 'Live Colour panel technology with rich, lifelike contrast from every viewing angle.',
        frame: '/assets/images/tv_qled_frameless_1797765403812.jpg'
      },
      {
        timeLabel: '0:36',
        headline: 'Google TV & Open Baffle Audio',
        detail: 'Voice remote search with Apple AirPlay & free wall-mount installation in Indore.',
        frame: '/assets/images/hero_smart_entertainment_1796963728810.jpg'
      }
    ]
  },
  {
    id: 'samsung-convertible-fridge-film',
    brand: 'Samsung',
    brandBadgeClass: 'bg-[#1D4ED8] text-white',
    title: 'Samsung Frost-Free Convertible Tech',
    subtitle: 'Digital Inverter reliability & 15-day farm freshness',
    durationSec: 42,
    durationText: '0:42',
    productId: 'refrigerators-samsung-1',
    thumbnail: '/assets/images/fridge_side_by_side_1797765402441.jpg',
    chapters: [
      {
        timeLabel: '0:00',
        headline: 'Convertible 5-in-1 Space',
        detail: 'Switch the freezer into extra fridge storage in seconds during family gatherings.',
        frame: '/assets/images/fridge_side_by_side_1797765402441.jpg'
      },
      {
        timeLabel: '0:14',
        headline: '20-Year Digital Inverter',
        detail: 'Consumes up to 50% less energy and runs smoothly on home inverters.',
        frame: '/assets/images/fridge_double_door_1797765403490.jpg'
      },
      {
        timeLabel: '0:28',
        headline: 'Twin Cooling Plus Moisture',
        detail: 'Independent air vents prevent odor mixing and lock freshness up to 15 days.',
        frame: '/assets/images/product_refrigerator_studio_1796964815778.jpg'
      }
    ]
  },
  {
    id: 'ifb-ai-steam-wash-film',
    brand: 'IFB',
    brandBadgeClass: 'bg-[#9D174D] text-white',
    title: 'IFB AI Steam Front Load Demo',
    subtitle: 'Hard-water Aqua Energie & 99.99% allergen steam wash',
    durationSec: 45,
    durationText: '0:45',
    productId: 'washing-machines-ifb-1',
    thumbnail: '/assets/images/wm_front_load_studio_1796965172065.jpg',
    chapters: [
      {
        timeLabel: '0:00',
        headline: 'AI Neural Fabric Sensing',
        detail: 'Detects fabric weight & soil level automatically to optimize water and spin cycles.',
        frame: '/assets/images/wm_front_load_studio_1796965172065.jpg'
      },
      {
        timeLabel: '0:15',
        headline: 'Aqua Energie Water Softener',
        detail: 'Built-in filter treats hard borewell water in Indore for brighter clothes.',
        frame: '/assets/images/wm_top_load_studio_1797765404778.jpg'
      },
      {
        timeLabel: '0:30',
        headline: 'Power Steam Hygiene Cycle',
        detail: '95°C hot steam eliminates allergens while Crescent Moon drum protects delicates.',
        frame: '/assets/images/wm_front_load_studio_1796965172065.jpg'
      }
    ]
  },
  {
    id: 'samsung-slimfry-microwave-film',
    brand: 'Samsung',
    brandBadgeClass: 'bg-[#C2410C] text-white',
    title: 'SlimFry Convection Cooking Film',
    subtitle: 'Healthy air-fried Indian snacks & ceramic enamel cavity',
    durationSec: 39,
    durationText: '0:39',
    productId: 'microwave-ovens-samsung-1',
    thumbnail: '/assets/images/microwave_convection_steel_1797765403790.jpg',
    chapters: [
      {
        timeLabel: '0:00',
        headline: 'SlimFry Zero Deep-Oil Crisp',
        detail: 'Circulates hot grill air to cook crisp samosas & cutlets with minimal oil.',
        frame: '/assets/images/microwave_convection_steel_1797765403790.jpg'
      },
      {
        timeLabel: '0:13',
        headline: '134 Indian Auto-Cook Menus',
        detail: 'One-touch paneer tikka, fresh curd making, and crispy rotis at home.',
        frame: '/assets/images/microwave_oven_studio_1796965184252.jpg'
      },
      {
        timeLabel: '0:26',
        headline: '10-Year Ceramic Cavity',
        detail: 'Scratch-resistant antibacterial enamel interior that wipes spotless in seconds.',
        frame: '/assets/images/hero_kitchen_appliances_1796963729469.jpg'
      }
    ]
  },
  {
    id: 'havells-auto-clean-chimney-film',
    brand: 'Havells',
    brandBadgeClass: 'bg-[#047857] text-white',
    title: 'Havells Gesture Chimney Showcase',
    subtitle: '1250 m³/hr suction & touchless wave control for Indian kitchens',
    durationSec: 45,
    durationText: '0:45',
    productId: 'kitchen-appliances-havells-2',
    thumbnail: '/assets/images/kitchen_chimney_studio_1797765404869.jpg',
    chapters: [
      {
        timeLabel: '0:00',
        headline: '1250 m³/hr High Suction Power',
        detail: 'Clears heavy Indian tadka smoke and grease instantly without noise.',
        frame: '/assets/images/kitchen_chimney_studio_1797765404869.jpg'
      },
      {
        timeLabel: '0:15',
        headline: 'Wave Gesture Control',
        detail: 'Turn suction levels up or down with a simple wave of your hand.',
        frame: '/assets/images/slider_luxury_kitchen_appliances_1796964817071.jpg'
      },
      {
        timeLabel: '0:30',
        headline: 'Filterless Thermal Auto-Clean',
        detail: 'Melts away trapped oil into a removable stainless collector cup automatically.',
        frame: '/assets/images/mixer_grinder_studio_1796965197612.jpg'
      }
    ]
  }
];

@Component({
  selector: 'app-brand-videos',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closePlayer()'
  },
  template: `
    <section class="bg-[#181615] text-white rounded-xl border border-[#292524] overflow-hidden shadow-xs">
      <!-- Top Editorial Cinema Header -->
      <div class="px-3.5 py-3.5 sm:px-5 sm:py-4 border-b border-[#292524] flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#1C1917] via-[#1C1917] to-[#292524]/70">
        <div class="flex items-start gap-2.5 sm:gap-3">
          <div class="w-9 h-9 rounded-lg bg-[#B91C1C]/20 border border-[#B91C1C]/40 text-[#F87171] flex items-center justify-center shrink-0">
            <mat-icon class="text-lg">play_circle</mat-icon>
          </div>
          <div>
            <div class="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#F87171]">
              <span>Official Company Films</span>
            </div>
            <h2 class="font-display text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
              Brand Product Videos &amp; Live Demos
            </h2>
          </div>
        </div>

        <a
          routerLink="/catalogue"
          class="text-xs font-medium text-[#D6D3CD] hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 px-3 py-1.5 rounded-lg inline-flex items-center gap-1 transition-colors shrink-0"
        >
          <span>Explore Catalogue</span>
          <mat-icon class="text-sm">arrow_forward</mat-icon>
        </a>
      </div>

      <!-- Responsive Video Cards: Smooth Horizontal Rail on Mobile + Clean Grid on Desktop -->
      <div class="p-3.5 sm:p-5">
        <div class="flex md:grid md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory pb-1 md:pb-0">
          @for (video of videos; track video.id) {
            <article class="w-[74vw] sm:w-[270px] md:w-auto shrink-0 snap-start bg-[#211E1C] hover:bg-[#292524] border border-white/10 hover:border-[#F87171]/60 rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-200 group">
              <button
                type="button"
                (click)="openPlayer(video)"
                class="text-left w-full cursor-pointer flex-1 flex flex-col focus:outline-none"
                [attr.aria-label]="'Watch ' + video.title"
              >
                <!-- Video Poster Thumbnail -->
                <div class="relative w-full aspect-[16/10] bg-white overflow-hidden">
                  <img
                    [src]="video.thumbnail"
                    [alt]="video.title"
                    referrerpolicy="no-referrer"
                    loading="eager"
                    decoding="sync"
                    class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/15"></div>

                  <!-- Brand Chip Top-Left -->
                  <span class="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded {{ video.brandBadgeClass }} shadow-xs">
                    {{ video.brand }}
                  </span>

                  <!-- Duration Chip Top-Right -->
                  <span class="absolute top-2 right-2 inline-flex items-center gap-1 bg-black/70 backdrop-blur-xs text-white text-[10px] font-mono px-1.5 py-0.5 rounded border border-white/15 tabular-nums">
                    <mat-icon class="text-[11px]">videocam</mat-icon>
                    <span>{{ video.durationText }}</span>
                  </span>

                  <!-- Center Play Button -->
                  <span class="absolute inset-0 flex items-center justify-center">
                    <span class="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 text-[#1C1917] group-hover:bg-[#B91C1C] group-hover:text-white shadow-lg flex items-center justify-center transition-all duration-200 group-hover:scale-110">
                      <mat-icon class="text-xl ml-0.5">play_arrow</mat-icon>
                    </span>
                  </span>

                  <!-- Bottom Official Demo Pill -->
                  <span class="absolute bottom-2 left-2 text-[10px] font-medium text-white/90 flex items-center gap-1">
                    <mat-icon class="text-xs text-[#4ADE80]">verified</mat-icon>
                    <span>Company Product Film</span>
                  </span>
                </div>

                <!-- Card Copy -->
                <div class="p-3 space-y-1 flex-1">
                  <h3 class="font-display text-xs sm:text-sm font-bold text-white group-hover:text-[#FCA5A5] transition-colors line-clamp-1">
                    {{ video.title }}
                  </h3>
                  <p class="text-[11px] text-[#A8A29E] line-clamp-2 leading-relaxed">
                    {{ video.subtitle }}
                  </p>
                </div>
              </button>

              <!-- Card Footer Action Strip -->
              <div class="px-3 pb-3 pt-1 flex items-center justify-between gap-2 border-t border-white/5 text-[11px]">
                <button
                  type="button"
                  (click)="openPlayer(video)"
                  class="text-[#FCA5A5] hover:text-white font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <mat-icon class="text-xs">smart_display</mat-icon>
                  <span>Watch Demo</span>
                </button>

                <a
                  [routerLink]="['/product', video.productId]"
                  class="text-[#D6D3CD] hover:text-white font-medium inline-flex items-center gap-0.5 transition-colors"
                >
                  <span>View Model</span>
                  <mat-icon class="text-xs">chevron_right</mat-icon>
                </a>
              </div>
            </article>
          }
        </div>
      </div>

      <!-- Interactive Cinema Video Showcase Modal -->
      @if (activeVideo(); as vid) {
        <div
          class="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="vid.title"
        >
          <button
            type="button"
            (click)="closePlayer()"
            aria-label="Close video player"
            class="fixed inset-0 w-full h-full cursor-default border-0 bg-transparent"
          ></button>

          <div class="relative z-10 w-full max-w-4xl bg-[#181615] text-white rounded-xl border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]">
            <!-- Player Top Bar -->
            <header class="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3 bg-[#1C1917]">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shrink-0 {{ vid.brandBadgeClass }}">
                  {{ vid.brand }}
                </span>
                <div class="min-w-0">
                  <h3 class="font-display text-sm sm:text-base font-bold text-white truncate">
                    {{ vid.title }}
                  </h3>
                  <p class="text-[11px] text-[#A8A29E] truncate">{{ vid.subtitle }}</p>
                </div>
              </div>

              <button
                type="button"
                (click)="closePlayer()"
                class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                aria-label="Close video"
              >
                <mat-icon class="text-lg">close</mat-icon>
              </button>
            </header>

            <!-- Main Animated Showroom Cinema Stage -->
            <div class="relative w-full aspect-[16/9] bg-[#0F0E0D] overflow-hidden select-none">
              @for (chap of vid.chapters; track chap.timeLabel; let idx = $index) {
                <img
                  [src]="chap.frame"
                  [alt]="chap.headline"
                  referrerpolicy="no-referrer"
                  loading="eager"
                  decoding="sync"
                  class="absolute inset-0 w-full h-full object-contain sm:object-cover transition-all duration-1000 ease-out"
                  [class.opacity-100]="activeChapterIndex() === idx"
                  [class.scale-105]="activeChapterIndex() === idx && isPlaying()"
                  [class.opacity-0]="activeChapterIndex() !== idx"
                  [class.scale-100]="activeChapterIndex() !== idx || !isPlaying()"
                />
              }

              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35 pointer-events-none"></div>

              <!-- Live Feature Callout Overlay synced to current video chapter -->
              @if (currentChapter(); as chap) {
                <div class="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
                  <div class="bg-black/65 backdrop-blur-md border border-white/15 rounded-lg p-3 sm:p-3.5 max-w-xl">
                    <span class="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#FCA5A5]">
                      <mat-icon class="text-xs">auto_awesome</mat-icon>
                      <span>Feature Highlight · {{ chap.timeLabel }}</span>
                    </span>
                    <h4 class="font-display text-sm sm:text-base font-bold text-white mt-0.5">
                      {{ chap.headline }}
                    </h4>
                    <p class="text-[11px] sm:text-xs text-[#E7E5E4] mt-0.5 leading-relaxed">
                      {{ chap.detail }}
                    </p>
                  </div>

                  <button
                    type="button"
                    (click)="togglePlay()"
                    class="self-start sm:self-end w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1C1917] flex items-center justify-center shadow-lg cursor-pointer transition-transform active:scale-95 shrink-0"
                    [attr.aria-label]="isPlaying() ? 'Pause video' : 'Play video'"
                  >
                    <mat-icon class="text-xl">{{ isPlaying() ? 'pause' : 'play_arrow' }}</mat-icon>
                  </button>
                </div>
              }
            </div>

            <!-- Interactive Progress Bar & Controls -->
            <div class="px-4 py-3 bg-[#1C1917] border-t border-white/10 space-y-3">
              <!-- Clickable Scrubber -->
              <div class="flex items-center gap-2.5">
                <span class="text-[11px] font-mono text-[#D6D3CD] tabular-nums w-9 shrink-0">
                  {{ elapsedLabel() }}
                </span>

                <button
                  type="button"
                  (click)="seekFromBar($event)"
                  aria-label="Seek video timeline"
                  class="flex-1 h-2 bg-white/15 rounded-full overflow-hidden cursor-pointer relative p-0 border-0"
                >
                  <span
                    class="block h-full bg-[#B91C1C] rounded-full transition-all duration-150"
                    [style.width.%]="progressPercent()"
                  ></span>
                </button>

                <span class="text-[11px] font-mono text-[#A8A29E] tabular-nums w-9 text-right shrink-0">
                  {{ vid.durationText }}
                </span>
              </div>

              <!-- Chapter Pills + Playback + Product Actions -->
              <div class="flex flex-wrap items-center justify-between gap-2.5">
                <div class="flex items-center gap-1.5">
                  <button
                    type="button"
                    (click)="prevVideo()"
                    class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <mat-icon class="text-sm">skip_previous</mat-icon>
                    <span class="hidden sm:inline">Prev</span>
                  </button>
                  <button
                    type="button"
                    (click)="togglePlay()"
                    class="px-3 py-1.5 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <mat-icon class="text-sm">{{ isPlaying() ? 'pause' : 'play_arrow' }}</mat-icon>
                    <span>{{ isPlaying() ? 'Pause' : 'Play' }}</span>
                  </button>
                  <button
                    type="button"
                    (click)="nextVideo()"
                    class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span class="hidden sm:inline">Next</span>
                    <mat-icon class="text-sm">skip_next</mat-icon>
                  </button>
                </div>

                <div class="flex items-center gap-2 ml-auto">
                  <a
                    [href]="activeWhatsAppUrl()"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-3 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                  >
                    <mat-icon class="text-sm">chat</mat-icon>
                    <span>Enquire Offer</span>
                  </a>
                  <a
                    [routerLink]="['/product', vid.productId]"
                    (click)="closePlayer()"
                    class="px-3 py-1.5 rounded-lg bg-white text-[#1C1917] hover:bg-[#F7F6F2] text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                  >
                    <span>View Product</span>
                    <mat-icon class="text-sm">arrow_forward</mat-icon>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </section>
  `
})
export class BrandVideosComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly enquiryService = inject(EnquiryService);
  private readonly productService = inject(ProductService);

  readonly videos = BRAND_VIDEOS_DATA;
  readonly activeVideo = signal<BrandVideo | null>(null);
  readonly isPlaying = signal(false);
  readonly elapsedSec = signal(0);

  private timer: ReturnType<typeof setInterval> | null = null;

  readonly progressPercent = computed(() => {
    const vid = this.activeVideo();
    if (!vid || vid.durationSec <= 0) return 0;
    return Math.min(100, (this.elapsedSec() / vid.durationSec) * 100);
  });

  readonly activeChapterIndex = computed(() => {
    const vid = this.activeVideo();
    if (!vid || vid.chapters.length === 0) return 0;
    const ratio = this.elapsedSec() / vid.durationSec;
    const idx = Math.floor(ratio * vid.chapters.length);
    return Math.min(vid.chapters.length - 1, Math.max(0, idx));
  });

  readonly currentChapter = computed(() => {
    const vid = this.activeVideo();
    if (!vid) return null;
    return vid.chapters[this.activeChapterIndex()] || vid.chapters[0];
  });

  readonly elapsedLabel = computed(() => {
    const secs = Math.floor(this.elapsedSec());
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  });

  readonly activeWhatsAppUrl = computed(() => {
    const vid = this.activeVideo();
    if (!vid) return this.enquiryService.getGeneralWhatsAppUrl();
    const prod = this.productService.getProductById(vid.productId);
    if (prod) {
      return this.enquiryService.getProductWhatsAppUrl(prod);
    }
    return this.enquiryService.getGeneralWhatsAppUrl(
      `Hello Anil Appliances, Indore! I just watched the ${vid.title} demo video and would like your best showroom price.`
    );
  });

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    const urls = new Set<string>();
    for (const v of this.videos) {
      urls.add(v.thumbnail);
    }
    for (const src of urls) {
      const img = new Image();
      img.src = src;
    }
  }

  ngOnDestroy() {
    this.stopTimer();
  }

  openPlayer(video: BrandVideo) {
    this.activeVideo.set(video);
    this.elapsedSec.set(0);
    this.isPlaying.set(true);
    this.startTimer();
  }

  closePlayer() {
    this.stopTimer();
    this.isPlaying.set(false);
    this.activeVideo.set(null);
  }

  togglePlay() {
    if (this.isPlaying()) {
      this.isPlaying.set(false);
      this.stopTimer();
    } else {
      this.isPlaying.set(true);
      this.startTimer();
    }
  }

  prevVideo() {
    const curr = this.activeVideo();
    if (!curr) return;
    const idx = this.videos.findIndex((v) => v.id === curr.id);
    const prev = this.videos[(idx - 1 + this.videos.length) % this.videos.length];
    this.openPlayer(prev);
  }

  nextVideo() {
    const curr = this.activeVideo();
    if (!curr) return;
    const idx = this.videos.findIndex((v) => v.id === curr.id);
    const next = this.videos[(idx + 1) % this.videos.length];
    this.openPlayer(next);
  }

  seekFromBar(event: MouseEvent) {
    const vid = this.activeVideo();
    const target = event.currentTarget as HTMLElement | null;
    if (!vid || !target) return;
    const rect = target.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    this.elapsedSec.set(ratio * vid.durationSec);
  }

  private startTimer() {
    this.stopTimer();
    this.timer = setInterval(() => {
      const vid = this.activeVideo();
      if (!vid || !this.isPlaying()) return;
      const next = this.elapsedSec() + 0.25;
      if (next >= vid.durationSec) {
        this.elapsedSec.set(0);
      } else {
        this.elapsedSec.set(next);
      }
    }, 250);
  }

  private stopTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}
