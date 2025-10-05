<template>
    <div>
        <div class="fixed md:hidden left-0 rounded-md shadow-md border pt-4 pb-3 px-1 items-center">
            <button class="text-center mx-1.5" type="button" data-drawer-target="setting-navigations" data-drawer-show="setting-navigations" data-drawer-backdrop="false" aria-controls="setting-navigations">
                <img :src="doubleRightArrowSVG"  class="w-4 h-5"/>
            </button>
        </div>

        <div id="setting-navigations" class="fixed top-0 left-0 z-40 w-64 h-screen p-4 overflow-y-auto transition-transform -translate-x-full bg-white items-center" tabindex="-1" aria-labelledby="setting-navigations-label">
            <div>
                <h2 id="setting-navigations-label">Pengaturan</h2>
                <button type="button" data-drawer-hide="setting-navigations" aria-controls="setting-navigations" class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 absolute top-2.5 right-2.5 inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white" >
                    <img :src="closeButtonSVG"  class="w-5"/>
                    <span class="sr-only">Close menu</span>
                </button>
            </div>
            <div class="mt-28 font-quicksand text-sm space-y-3">
                <ul class="mt-4 font-quicksand text-sm space-y-3">
                    <li class="border-l border-slate-200 hover:border-cyan-400 mt-1" :class="{ active: page == 'profile' }">
                        <a href="/settings/profile" class="flex space-x-2 pl-4">
                        <img :src="userEditSVG" class="w-4"/><span>Profile</span>
                        </a>
                    </li>
                    <li class="border-l border-slate-200 hover:border-cyan-400 mt-1" :class="{ active: page == 'account' }">
                        <a href="/settings/account" class="flex space-x-2 pl-4">
                        <img :src="userSettingSVG" class="w-4"/><span>Akun</span>
                        </a>
                    </li>
                </ul>
                    
            </div>
        </div>

        <div class="hidden md:block">
            <h2 class="font-quicksand font-semibold text-3xl">Pengaturan</h2>
            <ul class="font-quicksand font-medium text-xl mt-4 space-y-3">
                <li class="hover:bg-fuchsia-50 p-2" :class="{ active: page == 'profile' }">
                    <a href="/settings/profile" class="flex space-x-3">
                        <img :src="userEditSVG" class="w-5"/><span>Profile</span>
                    </a>
                </li>
                <li class="hover:bg-fuchsia-50 p-2" :class="{ active: page == 'account' }">
                    <a href="/settings/account" class="flex space-x-3">
                        <img :src="userSettingSVG" class="w-5"/><span>Akun</span>
                    </a>
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
import userEditSVG from '../assets/userEditIcon.svg'
import userSettingSVG from '../assets/userSettingIcon.svg'
import doubleRightArrowSVG from '../assets/doubleRightArrow.svg'
import closeButtonSVG from '../assets/closeButton.svg'

export default {
data(){
        return{
            page: window.location.href.split("/")[4],
            userEditSVG,
            userSettingSVG,
            doubleRightArrowSVG,
            closeButtonSVG
        }
    },
}
</script>

<style scoped>
.active{
    background-color: #a7f3d0;
}
</style>