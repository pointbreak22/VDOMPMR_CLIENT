import {Component, Input} from '@angular/core';
import {CategoryDto} from '../../../../api/generated/model';
import {NgClass} from '@angular/common';

@Component({
  selector: 'app-category-item',
  imports: [
    NgClass
  ],
  templateUrl: './category-item.html',
  styleUrl: './category-item.css',
})
export class CategoryItemComponent {
  @Input() category!: CategoryDto;
  @Input() level = 0; // уровень вложенности для позиционирования
}
