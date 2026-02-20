import {Injectable, Injector, signal, Type} from '@angular/core';
import {Overlay, OverlayRef} from '@angular/cdk/overlay';
import {ComponentPortal} from '@angular/cdk/portal';
import {Sidebar} from '../components/sidebar/sidebar';


export type SidebarSide = 'left' | 'right';

@Injectable({ providedIn: 'root' })
export class SidebarService {
  private overlayRef: OverlayRef | null = null;

  // Используем сигналы для мгновенного обновления уже открытого сайдбара
  currentTitle = signal('');
  currentComponent = signal<Type<any> | null>(null);
  currentSide = signal<SidebarSide>('right');

  constructor(private overlay: Overlay, private injector: Injector) {}

  open<T>(component: Type<T>, title: string, side: SidebarSide = 'right') {
    console.log('Sidebar opening:', title, component); // Если лога нет — кнопка не работает
    // Если сайдбар уже открыт — просто меняем данные (он не закроется)
    if (this.overlayRef) {
      // Если сторона та же — просто меняем контент
      if (this.currentSide() === side) {
        this.currentTitle.set(title);
        this.currentComponent.set(component);
        return;
      }
      // Если сторона другая — перезапускаем overlay
      this.close();
    }

    this.currentSide.set(side);
    this.currentTitle.set(title);
    this.currentComponent.set(component);

    const positionStrategy = this.overlay.position()
      .global()
      .top('0')
      .bottom('0');

    // Настраиваем сторону
    if (side === 'right') positionStrategy.right('0');
    else positionStrategy.left('0');

    this.overlayRef = this.overlay.create({
      positionStrategy,
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-dark-backdrop',
    });

    const portal = new ComponentPortal(Sidebar, null, this.injector);
    this.overlayRef.attach(portal);

    this.overlayRef.backdropClick().subscribe(() => this.close());
  }

  close() {
    if (this.overlayRef) {
      this.overlayRef.dispose();
      this.overlayRef = null;
    }
  }
}
