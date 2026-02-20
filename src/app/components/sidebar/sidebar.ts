import {ChangeDetectorRef, Component, effect, inject, Input, Type} from '@angular/core';
import {CommonModule, NgComponentOutlet} from '@angular/common';
import {PortalModule} from '@angular/cdk/portal';
import {animate, group, query, style, transition, trigger} from '@angular/animations';
import {SidebarService} from '../../services/sidebar-service';


@Component({
  selector: 'app-sidebar',
  standalone: true,
  // Добавляем NgComponentOutlet в импорты
  imports: [CommonModule, NgComponentOutlet],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  animations: [
    trigger('panelAnimation', [
      transition(':enter', [
        style({ transform: '{{ startTransform }}' }),
        // Изменили кривую на мощный вылет (out-expo) и время на 200мс
        animate('300ms cubic-bezier(0.16, 1, 0.3, 1)', style({ transform: 'translateX(0)' }))
      ], { params: { startTransform: 'translateX(100%)' } }),
      transition(':leave', [
        // Исчезновение еще быстрее
        animate('350ms ease-in', style({ transform: '{{ endTransform }}' }))
      ], { params: { endTransform: 'translateX(100%)' } })
    ]),

    trigger('contentAnimation', [
      transition('* => *', [
        style({ position: 'relative' }),
        query(':enter, :leave', [
          style({
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            left: 0
          })
        ], { optional: true }),

        group([
          query(':leave', [
            animate('350ms ease-in', style({ opacity: 0 }))
          ], { optional: true }),
          query(':enter', [
            style({ opacity: 0 }),
            // Вспышка контента без задержки, чтобы не ждать
            animate('200ms ease-out', style({ opacity: 1 }))
          ], { optional: true })
        ])
      ])
    ])
  ]
})
export class Sidebar {
  public service = inject(SidebarService);
  // Добавляем CDR на случай, если Angular "просмотрел" обновление в динамическом компоненте
  private cdr = inject(ChangeDetectorRef);

  constructor() {
    // Effect будет срабатывать каждый раз, когда меняется любой сигнал внутри
    effect(() => {
      this.service.currentComponent();
      this.service.currentTitle();
      this.cdr.markForCheck(); // Уведомляем Angular о необходимости перерисовки
    });
  }

  get animationParams() {
    const side = this.service.currentSide();
    return {
      value: 'visible',
      params: {
        startTransform: side === 'right' ? 'translateX(100%)' : 'translateX(-100%)',
        endTransform: side === 'right' ? 'translateX(100%)' : 'translateX(-100%)'
      }
    };
  }

  // Жизненный цикл: проверяем изменения при инициализации
  ngOnInit() {
    this.cdr.detectChanges();
  }
}
