import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/userService';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.scss'], // fixed: styleUrls (array)
})
export class UserForm implements OnInit {
  user: any = {};
  id = 0;

  constructor(
    private route: ActivatedRoute,
    private service: UserService,
    public router: Router,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id')) || 0;

    // first try navigation state (available when navigating via router.navigate(..., {state}))
    const navStateUser = (history && (history.state as any) && (history.state as any).user) ? (history.state as any).user : null;
    if (navStateUser) {
      this.user = navStateUser;
      try { this.cd.detectChanges(); } catch { /* noop */ }
      return;
    }

    // fallback: no single-user API -> fetch all users and find the one with matching id
    if (this.id) {
      this.service.getUsers().pipe(take(1)).subscribe({
        next: users => {
          this.user = users.find((u: any) => u.id === this.id) ?? {};
          try { this.cd.detectChanges(); } catch { /* noop */ }
        },
        error: err => {
          console.error('Failed to load users for form', err);
        }
      });
    }
  }

  submit() {
    if (!this.id) return;
    this.service.updateUser(this.id, this.user)
      .pipe(take(1))
      .subscribe(() => this.router.navigate(['/users']));
  }
}