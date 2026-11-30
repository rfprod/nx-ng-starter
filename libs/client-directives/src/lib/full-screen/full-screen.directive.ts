import { Directive, ElementRef, inject, signal } from '@angular/core';

interface IStyleConfiguration {
  width: string;
  height: string;
  position: string;
  top: string;
  bottom: string;
  overflow: string;
}

/**
 * Full screen directive.
 *
 * @note The directive must be attached to a element that contains at least
 * one child that should be displayed in the full-screen mode.
 *
 * @example
 * <div appFullScreen #fullScreen="fullScreen">
 *   <table mat-table [dataSource]="dataSource()">
 * </div>
 */
@Directive({
  selector: '[appFullScreen]',
  exportAs: 'fullScreen',
  standalone: false,
})
export class AppFullScreenDirective {
  private readonly el = inject(ElementRef<HTMLElement>);

  /** Original styles of the component. */
  private readonly originalStyles = signal<IStyleConfiguration | null>(null);

  /** Original height of the child component. */
  private readonly originalChildHeight = signal<string | null>(null);

  /** Full screen state. */
  public readonly enabled$ = signal(false);

  /**
   * Create a copy of the original styles.
   * @param el HTML element.
   */
  private backUpStyles(el: HTMLElement) {
    const styles: IStyleConfiguration = {
      width: el.style.width,
      height: el.style.height,
      position: el.style.position,
      top: el.style.top,
      bottom: el.style.bottom,
      overflow: el.style.overflow,
    };
    this.originalStyles.set(styles);

    const child = el.children.item(0);
    if (child !== null && child instanceof HTMLElement) {
      this.originalChildHeight.set(child.style.height);
    }
  }

  /**
   * Restore original styles from a copy.
   * @param el HTML element.
   */
  private restoreStyles(el: HTMLElement) {
    const styles = this.originalStyles();
    if (styles !== null) {
      el.style.width = styles.width;
      el.style.height = styles.height;
      el.style.position = styles.position;
      el.style.top = styles.top;
      el.style.bottom = styles.bottom;
      el.style.overflow = styles.overflow;
      this.originalStyles.set(null);

      const child = el.children.item(0);
      if (child !== null && child instanceof HTMLElement) {
        const height = this.originalChildHeight();
        if (height !== null) {
          child.style.height = height;
          this.originalChildHeight.set(null);
        }
      }
    }
  }

  /**
   * Set element styles.
   * @param el HTML element.
   */
  private setStyles(el: HTMLElement) {
    el.style.width = '100vw';
    el.style.height = '100vh';
    el.style.position = 'fixed';
    el.style.top = '0';
    el.style.bottom = '0';
    el.style.overflow = 'scroll';

    const child = el.children.item(0);
    if (child !== null && child instanceof HTMLElement) {
      child.style.height = `${el.clientHeight}px`;
    }
  }

  /** Toggle full screen. */
  public toggle(): void {
    const fullScreen = this.originalStyles();
    switch (fullScreen) {
      case null:
        this.maximize();
        break;
      default:
        this.minimize();
        break;
    }
  }

  /** Enable full screen mode. */
  public maximize(): void {
    const el = this.el.nativeElement;
    if (typeof el !== 'undefined') {
      this.backUpStyles(el);
      this.setStyles(el);
      this.enabled$.set(true);
    }
  }

  /** Disable full screen mode. */
  public minimize(): void {
    const el = this.el.nativeElement;
    if (typeof el !== 'undefined') {
      this.restoreStyles(el);
      this.enabled$.set(false);
    }
  }
}
