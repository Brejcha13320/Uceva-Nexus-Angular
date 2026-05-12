import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Category } from '../../../../core/interfaces/category.inteface';
import { ColorKey } from '../../../../core/interfaces/color-key.interface';
import { ColorService } from '../../../../core/services/color.service';

@Component({
  selector: 'app-list-categories',
  imports: [],
  templateUrl: './list-categories.html',
  styleUrl: './list-categories.scss',
})
export class ListCategories {
  @Input() categories: Category[] = [];
  @Output() onDeleteCategory = new EventEmitter<number>();

  colorService = inject(ColorService);

  getColor(colorKey: ColorKey){
    return this.colorService.getColor(colorKey).text;
  }

  deleteCategory(categoryId: number){
    this.onDeleteCategory.emit(categoryId);
  }

}
