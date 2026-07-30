import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-new-task',
  templateUrl: './add-new-task.component.html',
  styleUrls: ['./add-new-task.component.css']
})
export class AddNewTaskComponent {

tasks: any[] = [];
editingIndex: number | null = null;


searchText: string = '';
currentPage: number = 1;


   task = [
    {
      taskName:'sam',
      category: 'study',
      priority: 'high',
      dueDate: '20/07/2026',
      status: 'completed'
    },
    {
      taskName:'ram',
      category: 'study',
      priority: 'low',
      dueDate: '22/07/2026',
      status: 'completed'
    },
];

taskForm = {
  taskName: '',
  category: '',
  priority: '',
  dueDate: '',
  status: ''
};


isEditMode = false;
editIndex = -1;


editTask(task: any, index: number) {
  this.taskForm = { ...task };
  this.editIndex = index;
  this.isEditMode = true;
}

saveTask() {
    if (this.isEditMode) {
      this.tasks[this.editIndex] = { ...this.taskForm };
      this.isEditMode = false;
      this.editIndex = -1;
    } else {
      this.tasks.push({ ...this.taskForm, id: Date.now() });
    }
    this.resetForm();
  }

resetForm(): void{
  this.taskForm = {
    taskName: '',
    category: '',
    priority: '',
    dueDate: '',
    status: ''
  };
}


deleteTask(index: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.tasks.splice(index, 1);
    }
  }
}





  


