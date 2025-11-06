import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink, Router } from '@angular/router';
import { Task } from '../task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [MatButtonModule, MatCardModule, RouterLink],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  tasks: Task[] = (localStorage && localStorage.getItem('tasks')) ? JSON.parse(localStorage.getItem('tasks')!) : [];

  constructor(private router: Router) { }

  markInProgress(id: number) {
    this.updateTaskStatus(id, 'In Progress');
  }

  putOnHold(id: number) {
    this.updateTaskStatus(id, 'On Hold');
  }

  markAsDone(id: number) {
    this.updateTaskStatus(id, 'Done');
  }

  updateTaskStatus(id: number, status: string) {
    let task = this.tasks.find(task => task.id === id);

    if (task) {
      task.status = status;
    }

    if(localStorage)
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
    this.router.navigate(['/']);
  }

  deleteTask(id: number) {
    let taskIndex = this.tasks.findIndex(task => task.id === id);

    if (taskIndex !== -1) {
      this.tasks.splice(taskIndex, 1);
    }

    if(localStorage)
    localStorage.setItem('tasks', JSON.stringify(this.tasks));

  }
}
