<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Navbar from './components/navbar.vue'
import SDnavbar from './components/sdNavbar.vue'
import Settingnavbar from './components/settingNavbar.vue'
import Footer from './components/footer.vue'

import { onMounted } from 'vue'
import { initFlowbite } from 'flowbite'

onMounted(() => {
    initFlowbite();
})
</script>

<template>
<div>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <header class="sticky top-0 z-50">
    <Navbar />
    <div v-show="$route.path.split('/')[1] == 'sd'">
      <SDnavbar />
    </div>
  </header>
  <body class="flex flex-col min-h-screen">
    <RouterView />
  </body>
  <footer class="mt-auto">
    <Footer />
  </footer>
</div>

</template>

<script>
import { useAuthStore } from './stores/authStore'
import axios from 'axios'

export default{
  data(){
    return{
      authStore: useAuthStore(),
    }
  },
  methods:{
    // async getToken() {
    //   try{
    //       const response = await axios.get('http://localhost:3000/', {withCredentials: true})
    //       if(response.data.payload.status_code == 200){
    //         this.authStore.token = response.data.payload.datas[0].userId
    //         this.authStore.username = response.data.payload.datas[0].username
    //         this.authStore.email = response.data.payload.datas[0].email
    //         this.authStore.createdAt = response.data.payload.datas[0].createdAt
    //         this.authStore.isLoggedIn = true
    //       }
    //   }catch (error){
    //       console.log(error)
    //   }
    // },
    // async getBookmarks(){
    //   try{
    //     const response = await axios.get('http://localhost:3000/bookmarks', {withCredentials: true})
    //     this.authStore.bookmarks = response.data.payload.datas
    //     this.authStore.totalBookmarks = Object.keys(this.authStore.bookmarks).length
    //   }catch(error){
    //     console.log(error)
    //   }
    // },
    // async getDiscussion(){
    //   try{
    //     const response = await axios.get('http://localhost:3000/discussion', {withCredentials: true})
    //     this.authStore.discussion = response.data.payload.datas
    //     this.authStore.totalDiscussion = Object.keys(this.authStore.discussion).length
    //   }catch(error){
    //     console.log(error)
    //   }
    // },
  },
  mounted(){
    this.authStore.getToken()
    this.authStore.getBookmarks()
    this.authStore.getDiscussion()
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,700;1,500&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap');


</style>
