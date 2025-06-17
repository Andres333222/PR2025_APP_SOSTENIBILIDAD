import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RepositorioComponent } from './repositorio/repositorio.component';
import { RegistroComponent } from './auth/registro/registro.component';
import { DetalleComponent } from './repositorio/detalle/detalle.component';
import { TematicaComponent } from './repositorio/tematica/tematica.component';
import { BusquedaComponent } from './repositorio/busqueda/busqueda.component';
import { Resolver } from './resolver';

export const routes: Routes = [
    // { path: 'login', component: LoginComponent },
    { path: 'registro', component: RegistroComponent },
    { path: '', component: RepositorioComponent, resolve: { authToken: Resolver } },
    { path: 'detalle/:id', component: DetalleComponent, resolve: { authToken: Resolver }  },
    { path: 'tematica', component: TematicaComponent, resolve: { authToken: Resolver }  },
    { path: 'busqueda/:type/:criteria', component: BusquedaComponent, resolve: { authToken: Resolver }  }
];
