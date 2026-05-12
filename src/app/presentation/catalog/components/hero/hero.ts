import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Filter } from '../../../../core/interfaces/filter.interface';
import { Category } from '../../../../core/interfaces/category.inteface';
import { Platform } from '../../../../core/interfaces/platform.interface';
import { debounceTime, distinctUntilChanged, merge } from 'rxjs';

@Component({
  selector: 'app-hero',
  imports: [ReactiveFormsModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit {

  @Input() categories: Category[] = [];
  @Input() platforms: Platform[] = [];
  @Output() onFilter = new EventEmitter<Filter>();

  filterForm!: FormGroup;

  constructor(private formBuilder: FormBuilder){}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(){
    this.filterForm = this.formBuilder.group({
      search: [''],
      category: [''],
      platform: ['']
    });
    this.filterForm.valueChanges.pipe(
      debounceTime(300),
    ).subscribe(() => {
      this.emitFilter();
    });
  }

  emitFilter(){
    this.onFilter.emit(this.filterForm.value);
  }

}
