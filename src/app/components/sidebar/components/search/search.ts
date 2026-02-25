import {Component, inject, OnInit, signal} from '@angular/core';
import {CategoryDto} from '../../../../api/generated/model';
import {CategoryStore} from '../../../../core/stores/category.store';
import {NgTemplateOutlet} from '@angular/common';

@Component({
  selector: 'app-search',
  imports: [
    NgTemplateOutlet
  ],
  standalone:true,
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search implements OnInit{
  public categoryStore = inject(CategoryStore);

  isOpen = signal(false);
  selectedCategoryName = signal<string>('Все категории');

  ngOnInit() {
    this.categoryStore.loadCategories();
  }

  toggle() {
    this.isOpen.update(v => !v);
  }

  select(cat: CategoryDto) {
    this.selectedCategoryName.set(cat.name);
    this.isOpen.set(false);
  }
}
