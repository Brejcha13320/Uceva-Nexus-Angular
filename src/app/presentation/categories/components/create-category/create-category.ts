import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoriesService } from '../../../../core/services/categories.service';
import { ColorService } from '../../../../core/services/color.service';
import { ToastService } from '../../../../shared/services/toast.service';

@Component({
  selector: 'app-create-category',
  imports: [ReactiveFormsModule],
  templateUrl: './create-category.html',
  styleUrl: './create-category.scss',
})
export class CreateCategory implements OnInit {

  createCategoryForm!: FormGroup;

  formBuilder = inject(FormBuilder);
  colorService = inject(ColorService);
  toastService = inject(ToastService);
  categoriesService = inject(CategoriesService);

  ngOnInit(): void {
    this.initForm();
  }

  getShowCreateCategoryForm(){
    return this.categoriesService.showCreateCategoryForm();
  }

  initForm(){
    this.createCategoryForm = this.formBuilder.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      color: ['', Validators.required],
    });
  }

  createCategory(){
    if(this.createCategoryForm.invalid){
      this.toastService.show('Debe completar el formulario', true)
    } else {
      this.categoriesService.toggleShowCreateCategoryForm();
      this.toastService.show('Se ha creado la categoria de forma exitosa', false)
    }
  }

}
