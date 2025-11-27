import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { UserService } from '../../services/userService';
import { User } from '../../model/user';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './users.html',
  styleUrls: ['./users.scss']
})
export class Users implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  loading = false;
  error: string | null = null;

  // changed code: inject ChangeDetectorRef
  constructor(
    private userService: UserService,
    public router: Router,         // <-- made public so template can call router.navigate(...)
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadUsers();
  }

  onSearch(q: string) {
    const s = q?.trim().toLowerCase() || '';
    this.filteredUsers = s ? this.users.filter(u => (u.name || '').toLowerCase().includes(s) || (u.email || '').toLowerCase().includes(s)) : this.users;
  }

  loadUsers() {
    this.loading = true;
    this.error = null;
    this.userService.getUsers().pipe(take(1)).subscribe({
      next: (res: User[]) => {
        this.users = res;
        this.filteredUsers = res;
        this.loading = false;
        // changed code: ensure view is updated immediately
        try { this.cd.detectChanges(); } catch { /* noop */ }
      },
      error: err => {
        console.error('Error while fetching users:', err);
        this.error = 'Failed to load users';
        this.loading = false;
        try { this.cd.detectChanges(); } catch { /* noop */ }
      }
    });
  }

  edit(user: User) {
    this.router.navigate(['/user-form', user.id], { state: { user } });
  }

  confirmDelete(id: number) {
    if (!confirm('Delete this user? This action cannot be undone.')) return;

    console.log('Deleting user id=', id);
    this.userService.deleteUser(id).pipe(take(1)).subscribe({
      next: (res) => {
        console.log('Delete successful response:', res);
        // SPA-safe refresh: navigate away and back to force component reload
        // ensures no asset reload/mime issues from full page reload
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
          this.router.navigate(['/users']);
        });
      },
      error: err => {
        console.error('Delete failed', err);
        this.error = 'Failed to delete user';
      }
    });
  }

  trackById(_index: number, item: User) {
    return item.id;
  }
}
