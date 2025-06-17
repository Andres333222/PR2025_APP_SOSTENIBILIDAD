import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../environments/environment';

@Injectable()
export class Resolver implements Resolve<Observable<string>> {
    constructor(private authService: AuthService) {}

    resolve() {
        var objAuth = {
            clientId: environment.auth.cliend_id,
            clientSecret: environment.auth.client_secret
        };

        var result = this.authService.authLanding(objAuth);

        result.subscribe((response) => {
            let authToken = response.authToken;
            localStorage.setItem('authData', JSON.stringify(authToken));
        })
        return result;
    }
}