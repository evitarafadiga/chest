import { Component, inject, PLATFORM_ID, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Open } from './components/open/open';
import { OpenChest } from './components/open-chest/open-chest';
import { Closed } from './components/closed/closed';
import { isPlatformBrowser, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgIf, Open, OpenChest, Closed],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('chest');
  protected readonly isOpen = signal(false);
  protected readonly alreadyOpened = signal(false);
  protected readonly count = signal(0);
  protected readonly audioEnabled = signal(false);
  protected readonly isWobbling = signal(false);
  protected readonly hasChosenCard = signal(false);
  private platformId = inject(PLATFORM_ID);
  private audio: HTMLAudioElement | null = null;

  private readonly DAILY_PASSWORDS: Record<string, string> = {
    "2026-06-03": "ZZTU374",
    "2026-06-04": "THYU109",
    "2026-06-05": "UEJ739D",
    "2026-06-06": "WE03MC7",
    "2026-06-07": "APW83J5"
  };

  ngOnInit(): void {
    this.checkInitialState();
    this.preloadAudio();
  }

  private preloadAudio(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.audio = new Audio('wooden_treasure.mp3');
    }
  }

  private async requestAudioPermission(): Promise<boolean> {
    if (!isPlatformBrowser(this.platformId)) return false;
    
    try {
      const silentAudio = new Audio();
      silentAudio.src = 'data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCAhZGF0YTAxQkFTRVhCQVJfQkFTRVhFbGZ1bGx5IG1pbWVyZSBjb21wZXJzaW9uIGFsbCBvZiB0aGUgZmlnaHQgd2l0aCB0aGUgZmlnaHQ=';
      await silentAudio.play();
      silentAudio.pause();
      return true;
    } catch {
      return false;
    }
  }

  protected async enableAudio(): Promise<void> {
    const hasPermission = await this.requestAudioPermission();
    this.audioEnabled.set(hasPermission);
    if (hasPermission) {
      this.audio = new Audio('wooden_treasure.mp3');
    }
  }

  protected async toggleChest(): Promise<void> {
    if (this.alreadyOpened()) return;

    this.triggerWobble();

    if (!this.audioEnabled()) {
      const hasPermission = await this.requestAudioPermission();
      this.audioEnabled.set(hasPermission);
    }

    this.playOpenSound();

    this.count.set(this.count() + 1);

    const random = Math.floor(Math.random() * 10);
    
    if (this.count() > random) {
      this.isOpen.set(true);
      this.alreadyOpened.set(true);

      if (isPlatformBrowser(this.platformId)) {
        const todayStr = new Date().toISOString().split('T')[0];
        
        const hashedKey = btoa(todayStr + '_chest_opened');
        localStorage.setItem('chestState', hashedKey);

        const passwordForToday = this.DAILY_PASSWORDS[todayStr];
        if (passwordForToday) {
          localStorage.setItem('password', passwordForToday);
        }
      }
    }
  }

  protected checkCardChoice(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedChoice = localStorage.getItem('cardChoice');
      const todayStr = new Date().toISOString().split('T')[0];
      const expectedHash = btoa(todayStr + '_choice_made');
      
      this.hasChosenCard.set(savedChoice === expectedHash);
    }
  }

  protected triggerWobble(): void {
    this.isWobbling.set(true);
    setTimeout(() => this.isWobbling.set(false), 500);
  }

  private playOpenSound(): void {
    if (this.audio && this.audioEnabled()) {
      this.audio.currentTime = 0;
      this.audio.play().catch(() => {});
    }
  }

  private checkInitialState(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const savedState = localStorage.getItem('chestState');
    const todayStr = new Date().toISOString().split('T')[0];
    
    const expectedHash = btoa(todayStr + '_chest_opened');

    if (savedState === expectedHash) {
      this.isOpen.set(true);
      this.alreadyOpened.set(true);

      const savedChoice = localStorage.getItem('cardChoice');
      const expectedCardHash = btoa(todayStr + '_choice_made');
      this.hasChosenCard.set(savedChoice === expectedCardHash);
    } else {
      this.isOpen.set(false);
      this.alreadyOpened.set(false);
      this.hasChosenCard.set(false);
    }
  }
}