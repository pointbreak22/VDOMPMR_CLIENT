import {afterNextRender, Component, inject, OnInit, signal} from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {SocialLinks} from './components/social-links/social-links';
import {MenuIcon} from './components/menu-icon/menu-icon';
import {CategoriesService} from '../../api/generated/services/categories';
import {CategoryDto} from '../../api/generated/model';
import {CategoryStore} from '../../core/stores/category.store';
import {CategoryItemComponent} from './components/category-item/category-item';


@Component({
  selector: 'app-header',
  imports: [NgOptimizedImage, SocialLinks, MenuIcon, CategoryItemComponent],
  templateUrl: './header.html',
  standalone: true,
  styleUrl: './header.css',
})

export class Header implements OnInit {
  public categoryStore = inject(CategoryStore);

  ngOnInit(): void {
    // Теперь вызываем сразу.
    // На сервере это создаст HTML с категориями.
    // В браузере это подтянет данные из кэша (TransferState).
    this.categoryStore.loadCategories();
  }
}
