<script setup>
import Navbar from './views/layouts/Navbar.vue';
import Footer from './views/layouts/Footer.vue';
import Sidebar from './views/layouts/Sidebar.vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'


</script>

<template>
  <div class="container-fluid">
        <header>
          <!-- <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" /> -->
             <Navbar></Navbar>
          <!-- <div class="wrapper">        
          </div> -->
      </header>

      <div class="layout">
        <Sidebar></Sidebar>
          <main class="content">           
              <router-view />
          </main>

      </div>
      

  </div>
   <Footer></Footer>
  
</template>

<style scoped>
header {
  line-height: 1.5;
}

.layout {
  display: flex;
  margin-top: 60px;
  gap: 20px;
}

.layout > :first-child {
  width: 250px; /* Sidebar */
}
 /* Main content */
.layout > :last-child {
  flex: 1;
}


.navbar {
  margin-bottom: 20px;
}


.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  /* header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  } */

  /* .logo {
    margin: 0 2rem 0 0;
  } */
/* 
  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  } */
}








/* .navbar {
  margin-bottom: 0;    
} */

.content {
  padding: 20px;       /* Main content padding */
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .layout {
    flex-direction: column;
  }

  .layout > :first-child {
    width: 100%;
  }
}

</style>
