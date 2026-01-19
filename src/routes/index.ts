import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '@/views/pages/Dashboard.vue';
import Create from '@/views/pages/Create.vue';
// user imports
import ManageUsers from '@/views/pages/users/ManageUsers.vue';
import CreateUser from '@/views/pages/users/CreateUser.vue';
import DetailsUser from '@/views/pages/users/DetailsUser.vue';
import UpdateUser from '@/views/pages/users/UpdateUser.vue';
// employee imports
import EmployeeManage from '@/views/pages/employees/EmployeeManage.vue';
// category imports
import ManageCategories from '@/views/pages/categories/ManageCategories.vue';
import CreateCategory from '@/views/pages/categories/CreateCategory.vue';
import UpdateCategory from '@/views/pages/categories/UpdateCategory.vue';
import DetailsCategory from '@/views/pages/categories/DetailsCategory.vue';
// role imports
import RoleManage from '@/views/pages/roles/RoleManage.vue';
import RoleCreate from '@/views/pages/roles/RoleCreate.vue';
import RoleUpdate from '@/views/pages/roles/RoleUpdate.vue';
import RoleDetails from '@/views/pages/roles/RoleDetails.vue';
// service imports
import ManageServices from '@/views/pages/services/ManageServices.vue';
import CreateService from '@/views/pages/services/CreateService.vue';
import DetailsService from '@/views/pages/services/DetailsService.vue';
import UpdateService from '@/views/pages/services/UpdateService.vue';
// booking imports
import ManageBookings from '@/views/pages/bookings/ManageBookings.vue';
import CreateBookings from '@/views/pages/bookings/CreateBookings.vue';
import UpdateBookings from '@/views/pages/bookings/UpdateBookings.vue';
import DetailsBookings from '@/views/pages/bookings/DetailsBookings.vue';
// booking-service imports
import ManageBookingServices from '@/views/pages/bookingsservices/ManageBookingServices.vue';
import CreateBookingService from '@/views/pages/bookingsservices/CreateBookingService.vue';
import UpdateBookingService from '@/views/pages/bookingsservices/UpdateBookingService.vue';
import DetailsBookingService from '@/views/pages/bookingsservices/DetailsBookingService.vue';

import Home from '@/views/pages/Home.vue';
import BookingForm from '@/views/pages/BookingForm.vue';

const myRoutes = createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', component: Home},
        {path: '/dashboard', component: Dashboard},
        {path: '/create', component: Create},

        {path: '/users', component: ManageUsers},
        {path: '/users/create', component: CreateUser},
        {path: '/users/details/:id', component: DetailsUser},
        {path: '/users/update/:id', component: UpdateUser},

        {path: '/roles', component: RoleManage},
        {path: '/roles/create', component: RoleCreate},
        {path: '/roles/update/:id', component: RoleUpdate},
        {path: '/roles/details/:id', component: RoleDetails},

        {path: '/employees', component: EmployeeManage},

        {path: '/categories', component: ManageCategories},
        {path: '/categories/create', component: CreateCategory},
        {path: '/categories/update/:id', component: UpdateCategory},
        {path: '/categories/details/:id', component: DetailsCategory},

        {path: '/services', component: ManageServices},
        {path: '/services/create', component: CreateService},
        {path: '/services/details/:id', component: DetailsService},
        {path: '/services/update/:id', component: UpdateService},

        {path: '/bookings', component: ManageBookings},
        {path: '/bookings/create', component: CreateBookings},
        {path: '/bookings/update/:id', component: UpdateBookings},
        {path: '/bookings/details/:id', component: DetailsBookings},

        {path: '/booking-services', component: ManageBookingServices},
        {path: '/booking-services/create', component: CreateBookingService},
        {path: '/booking-services/update/:id', component: UpdateBookingService},
        {path: '/booking-services/details/:id', component: DetailsBookingService},

        {path: '/bookingform', component: BookingForm},

    ]
});
export default myRoutes