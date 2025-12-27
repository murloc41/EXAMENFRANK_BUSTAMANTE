import { Injectable } from '@angular/core';
import { Auth, User, authState, signInAnonymously, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user$: Observable<User | null>;

  constructor(private readonly auth: Auth) {
    this.user$ = authState(this.auth);
  }

  signInAnonymous(): Promise<User> {
    return signInAnonymously(this.auth).then(cred => cred.user);
  }

  signIn(email: string, password: string): Promise<User> {
    return signInWithEmailAndPassword(this.auth, email, password).then(cred => cred.user);
  }

  signUp(email: string, password: string): Promise<User> {
    return createUserWithEmailAndPassword(this.auth, email, password).then(cred => cred.user);
  }

  logout(): Promise<void> {
    return signOut(this.auth);
  }
}
