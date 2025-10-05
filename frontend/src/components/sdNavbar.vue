<template>
<div>
    <div class="flex bg-zinc-50 items-center border-b p-1.5">
        <button class="text-center mx-1.5 lg:hidden" type="button" data-drawer-target="drawer-navigations" data-drawer-show="drawer-navigations" data-drawer-backdrop="false" aria-controls="drawer-navigations">
            <img :src="hamburgerSVG"  class="w-4 h-5"/>
        </button>
        <ol class="flex items-center text-xs leading-6 whitespace-nowrap min-w-0 font-mono text-slate-600 lg:ml-3">
            <li v-for="index in $route.path.split('/').length - 1" :key="index" class="flex">
                {{$route.path.split("/")[index]}}
                <img v-if="index < $route.path.split('/').length - 1" :src="doubleRightArrowSVG" class="w-2.5 mx-1.5"/>
            </li>
        </ol>
    </div>

    <div id="drawer-navigations" class="fixed top-0 left-0 z-40 w-64 h-screen p-4 overflow-y-auto transition-transform -translate-x-full bg-white items-center" tabindex="-1" aria-labelledby="drawer-navigations-label">
        <h5 id="drawer-navigations-label" class="text-base font-semibold text-gray-500 uppercase dark:text-gray-400">Menu</h5>
        <button type="button" data-drawer-hide="drawer-navigations" aria-controls="drawer-navigations" class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 absolute top-2.5 right-2.5 inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white" >
            <img :src="closeButtonSVG"  class="w-5"/>
            <span class="sr-only">Close menu</span>
        </button>
        <ul class="mt-4 font-roboto">
            <li>
                <h4 class="text-slate-900 font-bold text-lg">Sekolah Dasar</h4>
            </li>
            <li class="border-l border-slate-200 hover:border-cyan-400 mt-1">
                <router-link to="/sd/introduction" class="text-slate-900 text-xs pl-3">Introduction</router-link>
            </li>
            <li class="mt-5 text-slate-900">
                <h5 class="font-semibold mb-2 text-sm">Kelas 1</h5>
                <ul class="border-l border-slate-200 space-y-2 text-xs">
                    <li>
                        <router-link to="/sd/bilangan-cacah" @click="close" class="block pl-3  border-l border-transparent hover:border-cyan-400">Bilangan Cacah</router-link>
                    </li>
                    <li>
                        <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Penjumlahan dan Pengurangan</router-link>
                    </li>
                    <li>
                        <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Bangun Ruang</router-link>
                    </li>
                    <li>
                        <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Nilai Tempat</router-link>
                    </li>
                    <li>
                        <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Satuan Berat</router-link>
                    </li>
                </ul>
            </li>
            <li class="mt-5 text-slate-900">
                <h5 class="font-semibold mb-2 text-sm">Kelas 2</h5>
                <ul class="border-l border-slate-200 space-y-2 text-xs">
                    <li>
                        <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Perkalian dan Pembagian</router-link>
                    </li>
                    <li>
                        <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Pengukuran Waktu, Panjang dan Berat</router-link>
                    </li>
                    <li>
                        <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Bangun Datar</router-link>
                    </li>
                </ul>
            </li>
        </ul>
    </div>

    <div class="hidden lg:block fixed inset-0 top-[9.8rem] right-auto px-5 pb-6 overflow-y-auto z-20 h-full">
        <nav class="relative">
            <ul class="mt-4 font-roboto ">
                <li>
                    <h4 class="text-slate-900 font-bold text-xl">Sekolah Dasar</h4>
                </li>
                <li class="border-l border-slate-200 hover:border-cyan-400 mt-1">
                    <router-link to="/" class="text-slate-900 text-sm pl-3">Introduction</router-link>
                </li>
                <li class="mt-5 text-slate-900">
                    <h5 class="font-semibold mb-2 text-lg">Kelas 1</h5>
                    <ul class="border-l border-slate-200 space-y-2 text-sm">
                        <li>
                            <router-link to="/sd/bilangan-cacah" class="block pl-3  border-l border-transparent hover:border-cyan-400">Bilangan Cacah</router-link>
                        </li>
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Penjumlahan dan Pengurangan</router-link>
                        </li>
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Bangun Ruang</router-link>
                        </li>
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Nilai Tempat</router-link>
                        </li>
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Satuan Berat</router-link>
                        </li>
                    </ul>
                </li>
                <li class="mt-5 text-slate-900">
                    <h5 class="font-semibold mb-2 text-lg">Kelas 2</h5>
                    <ul class="border-l border-slate-200 space-y-2 text-sm">
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Perkalian dan Pembagian</router-link>
                        </li>
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Pengukuran Waktu, Panjang dan Berat</router-link>
                        </li>
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Bangun Datar</router-link>
                        </li>
                    </ul>
                </li>
                <li class="mt-5 text-slate-900">
                    <h5 class="font-semibold mb-2 text-lg">Kelas 3</h5>
                    <ul class="border-l border-slate-200 space-y-2 text-sm">
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Perkalian dan Pembagian</router-link>
                        </li>
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Pengukuran Waktu, Panjang dan Berat</router-link>
                        </li>
                        <li>
                            <router-link to="/" class="block pl-3  border-l border-transparent hover:border-cyan-400">Bangun Datar</router-link>
                        </li>
                    </ul>
                </li>
                
            </ul>
        </nav>
    </div>
</div>
</template>

<script>
import { useAuthStore } from '../stores/authStore'
import hamburgerSVG from '../assets/hamburgerButton.svg'
import doubleRightArrowSVG from '../assets/doubleRightArrow.svg'
import closeButtonSVG from '../assets/closeButton.svg'
import { Drawer } from 'flowbite'

export default {
    data(){
        return{
            authStore: useAuthStore(),
            targetEL : "",
            hamburgerSVG,
            doubleRightArrowSVG,
            closeButtonSVG,
        }
    },
    methods : {
        close() {
            console.log(this.targetEL)
            const drawer = new Drawer(this.targetEL)
            drawer.hide()
        }
    },
    mounted(){
        this.targetEL = document.getElementById('drawer-navigations')
        console.log(document.getElementById('drawer-navigations'))
    }
}
</script>

<style>

</style>