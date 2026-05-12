import { Component, inject, OnInit } from '@angular/core';
import { Category } from '../../../../core/interfaces/category.inteface';
import { CategoriesService } from '../../../../core/services/categories.service';
import { ToastService } from '../../../../shared/services/toast.service';
import { CreateCategory } from '../../components/create-category/create-category';
import { HeaderCategories } from '../../components/header-categories/header-categories';
import { ListCategories } from '../../components/list-categories/list-categories';

@Component({
  selector: 'app-categories',
  imports: [
    HeaderCategories,
    CreateCategory,
    ListCategories
  ],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories implements OnInit {
  categories: Category[] = [];
  categoriesService = inject(CategoriesService)
  toastService = inject(ToastService);

  ngOnInit(): void {
    this.getAllCategories();
  }
  
  getAllCategories(){
    this.categoriesService.getAllCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (error) => {
        console.log(error);
        this.toastService.show('Ha ocurrido un error al intentar eliminar', true);
      }
    });
  }

  deleteCategory(categoryId: number){
    this.categoriesService.deleteCategory(categoryId).subscribe({
      next: () => {
        this.toastService.show('Categoria eliminada de forma exitosa', false);
        this.getAllCategories();
      },
      error: (error) => {
        console.log(error);
        this.toastService.show('Ha ocurrido un error al intentar eliminar', true)
      }
    })
  }

}
