import {inject, Injectable, signal, computed, PLATFORM_ID, makeStateKey, TransferState} from '@angular/core';
import {CategoriesService} from '../../api/generated/services/categories';
import {CategoryDto} from '../../api/generated/model';
import {isPlatformBrowser, isPlatformServer} from '@angular/common';

// Создаем ключ для передачи данных между сервером и браузером
const CATEGORIES_KEY = makeStateKey<CategoryDto[]>('categories_state');

@Injectable({ providedIn: 'root' })
export class CategoryStore {
  private categoriesApi = inject(CategoriesService);
  private platformId = inject(PLATFORM_ID);
  private transferState = inject(TransferState);

  private _categories = signal<CategoryDto[]>([]);
  public readonly categories = this._categories.asReadonly();

  loadCategories() {
    // 1. Проверяем, есть ли данные в TransferState (пришли ли они с сервера)
    const savedData = this.transferState.get(CATEGORIES_KEY, null);

    if (savedData) {
      this._categories.set(savedData);
      return;
    }

    // 2. Если данных нет, делаем запрос
    this.categoriesApi.getAllCategories('application/json').subscribe({
      next: (data) => {
        this._categories.set(data);

        // 3. Если мы на сервере, сохраняем результат для передачи браузеру
        if (isPlatformServer(this.platformId)) {
          this.transferState.set(CATEGORIES_KEY, data);
        }
      }
    });
  }
}
