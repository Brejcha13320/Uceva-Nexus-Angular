import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Category } from '../interfaces/category.inteface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  
  private _showCreateCategoryForm = signal(false);
  readonly showCreateCategoryForm = this._showCreateCategoryForm.asReadonly();

  constructor(private http: HttpClient){}


  toggleShowCreateCategoryForm(){
    this._showCreateCategoryForm.update(v => !v);
  }

  getAllCategories(): Observable<Category[]>{
    return this.http.get<Category[]>('/categories');
  }

  deleteCategory(categoryId: number): Observable<Category>{
    return this.http.delete<Category>(`/categories/${categoryId}`);
  }

}
