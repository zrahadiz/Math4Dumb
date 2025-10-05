<template>
    <div>
        <nav class="bg-navBg">
            <div class="flex justify-between items-center mx-auto max-w-screeen-xl p-3.5">
                <a href="/" class="flex  items-center">
                    <img src="../assets/math_logo.png" alt="logo" class="h-11"/>
                    <div class="hidden text-3xl font-roboto space-x-1.5  ml-2 xs:flex">
                        <div class="font-bold italic text-emerald-800" >Math</div>
                        <div class="font-bold italic text-green-600">4</div>
                        <div class="font-bold italic text-emerald-800">Dumb</div>
                    </div>
                </a>
                <div class="space-x-1.5" v-if="!authStore.token && $route.path != '/login' && $route.path != '/register'">
                    <router-link to="/login" class="font-medium text-white text-sm border-solid rounded-lg  bg-emerald-600 hover:bg-emerald-700 px-3 py-2 text-center">Log in</router-link>
                </div>
                <button id="user-trigger" data-dropdown-toggle="user-dropdown"  data-dropdown-offset-distance="-40" data-dropdown-offset-skidding="70" data-dropdown-placement="left" type="button" v-show="authStore.token">
                    <img :src="userCircleSVG" class="w-8"/>
                </button>
                <div id="user-dropdown" class="hidden z-10 bg-white p-3 rounded-md" >
                    <div class="space-y-1.5">
                        <router-link to="/user/bookmarks" @click="closeUserDroprown" class="flex space-x-2 items-center hover:text-crimson">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                            </svg>
                            <span>User Profile</span>
                        </router-link>
                        <a href="/settings/profile" @click="closeUserDroprown" class="flex space-x-2 items-center hover:text-crimson">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>Setting</span>
                        </a>
                        <button @click="logout" class="flex space-x-2 items-center hover:text-crimson">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                            </svg>
                            <span>Log Out</span>
                        </button>        
                    </div>
                </div>
            </div>
        </nav>
        <!--{{authStore}}-->
        <nav class="bg-emerald-900">
            <div class="flex  justify-between px-4 py-3">
                <div class="items-center">
                    <ul class="flex flex-row font-medium text-white space-x-8">
                        <li>
                            <a href="/" class="hover:text-crimson focus:text-crimson">Home</a>
                        </li>
                        <li>
                            <button id="class-trigger" data-dropdown-toggle="class-dropdown" class="flex hover:text-crimson focus:text-crimson">Class
                                <svg class="w-3 h-4 ml-1.5 mt-1.25" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/></svg>
                            </button>

                            <div id="class-dropdown" class="z-50 hidden bg-white divide-y divide-green-800 rounded-lg shadow w-48">
                                <ul class="py-2 text-sm text-gray-600" aria-labelledby="dropdownNavbarLink">
                                    <li>
                                        <router-link to="/sd/introduction" @click="closeClassDroprown" class="block py-2 px-4 hover:bg-slate-100">Sekolah Dasar</router-link>
                                        <router-link to="/smp" @click="closeClassDroprown" class="block py-2 px-4 hover:bg-slate-100">Sekolah Menengah Pertama</router-link>
                                        <router-link to="/sma" @click="closeClassDroprown" class="block py-2 px-4 hover:bg-slate-100">Sekolah Menengah Atas</router-link>
                                    </li>
                                </ul>
                            </div>
                        </li>
                        <li>
                            <router-link to="/discussion" class="hover:text-crimson focus:text-crimson">Discussion</router-link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </div>
</template>

<script>
import { useAuthStore } from '../stores/authStore'
import  {Dropdown} from "flowbite"
import { useRouter } from 'vue-router';
import AuthenticationService from '@/service/AuthenticationService'
import userCircleSVG from '../assets/userCircleIcon.svg'

export default {
    data(){
        return{
            authStore: useAuthStore(),
            router: useRouter(),
            userTriggerEl: null,
            userTargetEl: null,
            classTriggerEl: null,
            classTargetEl: null,
            userCircleSVG
        }
    },
    methods: {
        async logout() {
            try {
                await AuthenticationService.logout()
                this.authStore.token = null
                this.authStore.isLoggedIn = true
                this.closeUserDroprown()
                alert("logout successfully")
                this.router.push('/')
            }catch (error){
                console.log(error)
                this.error = error.response.data.payload.message
                console.log(this.error)
                alert(this.error)
            }
        },
        closeUserDroprown(){
            // console.log(this.triggerEL)
            const dropdown = new Dropdown(this.userTargetEl, this.userTriggerEl)
            dropdown.hide()
        },
        closeClassDroprown(){
            // console.log(this.triggerEL)
            const dropdown = new Dropdown(this.classTargetEl, this.classTriggerEl)
            dropdown.hide()
        }
    },
    mounted(){
        this.userTriggerEl = document.getElementById('user-trigger')
        this.userTargetEl = document.getElementById('user-dropdown')
        this.classTriggerEl = document.getElementById('class-trigger')
        this.classTargetEl = document.getElementById('class-dropdown')
    }
}
</script>

<style scoped>

</style>