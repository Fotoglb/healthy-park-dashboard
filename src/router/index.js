import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import DashboardView from '@/views/DashboardView.vue'
import SubscriptionsView from '@/views/SubscriptionsView.vue'
import ComplaintsView from '@/views/ComplaintsView.vue'
import ProductsView from '@/views/ProductsView.vue'
import MenusView from '@/views/MenusView.vue'
import PackageCategoriesView from '@/views/PackageCategoriesView.vue'
import MenuPackagesView from '@/views/MenuPackagesView.vue'
import DeliveryMapView from '@/views/DeliveryMapView.vue'
import CouriersView from '@/views/CouriersView.vue'
import DeliveryTimesView from '@/views/DeliveryTimesView.vue'
import BranchesView from '@/views/BranchesView.vue'
import OperationReportView from '@/views/OperationReportView.vue'
import MarketingRecordsView from '@/views/MarketingRecordsView.vue'
import MarketingEntityView from '@/views/MarketingEntityView.vue'
import CustomersView from '@/views/CustomersView.vue'
import OrdersView from '@/views/OrdersView.vue'
import PlaceholderView from '@/views/PlaceholderView.vue'
import { navigation } from '@/navigation'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/dashboard', redirect: '/' },
    { path: '/subscriptions', name: 'subscriptions', component: SubscriptionsView },
    { path: '/complaints', name: 'complaints', component: ComplaintsView },
    { path: '/products', name: 'products', component: ProductsView },
    { path: '/menu', name: 'menu', component: MenusView },
    { path: '/package-categories', name: 'package-categories', component: PackageCategoriesView },
    { path: '/menu-packages', name: 'menu-packages', component: MenuPackagesView },
    { path: '/delivery-map', name: 'delivery-map', component: DeliveryMapView },
    { path: '/couriers', name: 'couriers', component: CouriersView },
    { path: '/delivery-times', name: 'delivery-times', component: DeliveryTimesView },
    { path: '/branches', name: 'branches', component: BranchesView },
    { path: '/delivery-reports', name: 'delivery-reports', component: OperationReportView },
    { path: '/packaging-reports', name: 'packaging-reports', component: OperationReportView },
    { path: '/quantity-reports', name: 'quantity-reports', component: OperationReportView },
    { path: '/abandoned-carts', name: 'abandoned-carts', component: MarketingRecordsView },
    { path: '/coupons', name: 'coupons', component: MarketingRecordsView },
    { path: '/campaigns', name: 'campaigns', component: MarketingEntityView },
    { path: '/reviews', name: 'reviews', component: MarketingEntityView },
    { path: '/companies', name: 'companies', component: MarketingEntityView },
    { path: '/customers', name: 'customers', component: CustomersView },
    { path: '/orders', name: 'orders', component: OrdersView },
    ...navigation.flatMap((group) => group.items)
      .filter((item) => !['/dashboard', '/subscriptions', '/complaints', '/products', '/menu', '/package-categories', '/menu-packages', '/delivery-map', '/couriers', '/delivery-times', '/branches', '/delivery-reports', '/packaging-reports', '/quantity-reports', '/abandoned-carts', '/coupons', '/campaigns', '/reviews', '/companies', '/customers', '/orders'].includes(item.path))
      .map((item) => ({
        path: item.path,
        name: item.path.slice(1),
        component: PlaceholderView,
        meta: { title: item.title },
      })),
  ],
})

export default router
