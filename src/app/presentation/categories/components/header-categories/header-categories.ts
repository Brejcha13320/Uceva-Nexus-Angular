import { Component, inject } from '@angular/core';
import { CategoriesService } from '../../../../core/services/categories.service';

@Component({
  selector: 'app-header-categories',
  imports: [],
  templateUrl: './header-categories.html',
  styleUrl: './header-categories.scss',
})
export class HeaderCategories {
  categoriesService = inject(CategoriesService);

  getShowCreateCategoryForm(){
    return this.categoriesService.showCreateCategoryForm();
  }

  toggleShowCreateCategoryForm(){
    this.categoriesService.toggleShowCreateCategoryForm();
  }

}
