import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { UsComponent } from './pages/us/us.component';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { PrivacyComponent } from './pages/privacy/privacy.component';
import { ConditionComponent } from './pages/conditions/condition.component';
import { ProductComponent } from './pages/product/product.component';
import { JobsComponent } from './pages/jobs/jobs.component';
import { DetailsProductComponent } from './pages/details-product/details-product.component';
import { Error404Component } from './pages/error-404/error-404.component';
import { StoresComponent } from './pages/stores/stores.component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'us', component: UsComponent },
    { path: 'catalog', component: CatalogComponent },
    { path: 'privacy', component: PrivacyComponent},
    { path: 'conditions', component: ConditionComponent},
    { path: 'product/:type', component: ProductComponent},
    { path: 'jobs', component: JobsComponent},
    { path: 'details-product/:id', component: DetailsProductComponent},
    { path: 'stores', component: StoresComponent},
    { path: '**', component: Error404Component}
];