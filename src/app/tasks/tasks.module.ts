import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';//to import pipes

import { TasksComponent } from './tasks.component';
import { TaskComponent } from './task/task.component';
import { NewTaskComponent } from './new-task/new-task.component';
import { SharedModule } from '../shared/shared.module';
import { FormsModule } from '@angular/forms';

@NgModule({
    declarations:[TasksComponent, TaskComponent, NewTaskComponent],
    exports: [TasksComponent],//because only this component it is used by AppComponent
    imports: [CommonModule, FormsModule, SharedModule]
})

export class TasksModule{}
