import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Producto } from './pages/producto/producto';

export const routes: Routes = [
    { path: "home", component: Home },
    { path: "login", component: Login },
    { path: "registro", component: Registro },
    { path: "producto", component: Producto },

    { path: "", redirectTo: "home", pathMatch:"full"}
];
