<template>
<div>
  <div class="bg-gradient-to-t from-emerald-600 to-emerald-900 text-center px-10 py-28">
    <h2 class="font-mono font-bold text-4xl text-white">Road to Math</h2>
    <h3 class="font-mono font-bold text-lg text-amber-200 mt-6 mb-8">Mastering math from basic with Math 4 Dumb</h3>
    <router-link to="/discussion" class="rounded-lg p-2 xs:p-3.5 bg-yellow-200 font-mono font-bold text-xs xs:text-sm text-emerald-900 hover:text-white hover:bg-yellow-300">Convey your confusion</router-link>
  </div>
  <div class="mx-28 mt-8 mb-3">
    <p class="font-bebasNeue text-2xl" >Masuk Kelas</p>
    <button data-collapse-toggle="filter-option" type="button"  class="inline-flex items-center justify-center rounded-lg outline p-1 text-xs font-roboto md:hidden" aria-controls="filter-option" aria-expanded="false">
      <span class="sr-only">Open Filter Menu</span>
      <img :src="filterSVG" class="w-3"/><span>Filter</span>
    </button>
    <div id="filter-option" class="hidden w-full outline rounded bg-slate-100 mt-1 md:block md:w-auto md:outline-none md:rounded-none md:bg-transparent" >
      <ul class="flex flex-col py-2 text-sm font-roboto font-semibold justify-center text-emerald-800 space-y-2 md:flex-row md:space-y-0">
        <li class="hover:bg-emerald-200 md:hover:bg-transparent">
          <button class="block md:outline rounded-lg w-full md:w-20 md:mx-4 md:px-7 md:py-1 md:hover:bg-emerald-200" :class="{ active: all == true }" @click="all = true">ALL</button>
        </li>
        <li class="hover:bg-emerald-200 md:hover:bg-transparent">
          <button class="block  rounded-lg w-full md:w-20 md:mx-4 md:px-8 md:py-1 md:outline md:hover:bg-emerald-200" :class="{ active: sd == true && all == false }" @click="sdActive">SD</button>
        </li>
        <li class="hover:bg-emerald-200 md:hover:bg-transparent">
          <button class="block md:outline rounded-lg w-full md:w-20 md:mx-4 md:px-6 md:py-1 md:hover:bg-emerald-200" :class="{ active: smp == true && all == false }" @click="smpActive">SMP</button>
        </li>
        <li class="hover:bg-emerald-200 md:hover:bg-transparent">
          <button class="block md:outline rounded-lg w-full md:w-20 md:mx-4 md:px-6 md:py-1 md:hover:bg-emerald-200" :class="{ active: sma == true && all == false }" @click="smaActive">SMA</button>
        </li>
      </ul>
    </div>
  </div>
  
  <div class="cardScroll flex mx-28 overflow-x-scroll no-scrollbar touch-pan-x" @mousedown="mousePressed" @mouseup="mouseNotActive" @mousemove="contentDrag" @mouseleave="mouseNotActive">
    <div class="flex flex-no-wrap">
      <div class="flex" v-if="sd == true || all == true">
        <div class="bg-gradient-to-br from-pink-400 to-pink-800 w-52 h-30 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-pink-600 hover:to-pink-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/sd.png" alt="logo" class="w-16"/>
            <p class="font-roboto font-bold text-xl text-white italic">Kelas 1</p>
          </div>
        </div>
        <div class="bg-gradient-to-br from-pink-400 to-pink-800 w-52 h-30 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-pink-600 hover:to-pink-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/sd.png" alt="logo" class="w-16"/>
            <p class="font-roboto font-bold text-xl text-white italic">Kelas 2</p>
          </div>
        </div>
        <div class="bg-gradient-to-br from-pink-400 to-pink-800 w-52 h-30 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-pink-600 hover:to-pink-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/sd.png" alt="logo" class="w-16"/>
            <p class="font-roboto font-bold text-xl text-white italic">Kelas 3</p>
          </div>
        </div>
        <div class="bg-gradient-to-br from-pink-400 to-pink-800 w-52 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-pink-600 hover:to-pink-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/sd.png" alt="logo" class="w-16"/>
            <p class="font-roboto font-bold text-xl text-white italic">Kelas 4</p>
          </div>
        </div>
        <div class="bg-gradient-to-br from-pink-400 to-pink-800 w-52 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-pink-600 hover:to-pink-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/sd.png" alt="logo" class="w-16"/>
            <p class="font-roboto font-bold text-xl text-white italic">Kelas 5</p>
          </div>
        </div>
        <div class="bg-gradient-to-br from-pink-400 to-pink-800 w-52 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-pink-600 hover:to-pink-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/sd.png" alt="logo" class="w-16"/>
            <p class="font-roboto font-bold text-xl text-white italic">Kelas 6</p>
          </div> 
        </div>
      </div>
      <div class="flex" v-if="smp == true || all == true">
        <div class="bg-gradient-to-br from-blue-400 to-blue-800 w-52 h-30 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-blue-600 hover:to-blue-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/smp.png" alt="logo" class="w-14"/>
            <p class="font-roboto font-bold text-xl text-white italic">Kelas 7</p>
          </div> 
        </div>
        <div class="bg-gradient-to-br from-blue-400 to-blue-800 w-52 h-30 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-blue-600 hover:to-blue-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/smp.png" alt="logo" class="w-14"/>
            <p class="font-roboto font-bold text-xl text-white italic">Kelas 8</p>
          </div> 
        </div>
        <div class="bg-gradient-to-br from-blue-400 to-blue-800 w-52 h-30 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-blue-600 hover:to-blue-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/smp.png" alt="logo" class="w-14"/>
            <p class="font-roboto font-bold text-xl text-white italic">Kelas 9</p>
          </div> 
        </div>
      </div>
      <div class="flex" v-if="sma == true || all == true">
        <div class="bg-gradient-to-br from-indigo-400 to-indigo-800 w-52 h-30 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-indigo-600 hover:to-indigo-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/sma.png" alt="logo" class="w-16"/>
            <p class="font-roboto font-bold text-xl text-white italic mt-1">Kelas 10</p>
          </div> 
        </div>
        <div class="bg-gradient-to-br from-indigo-400 to-indigo-800 w-52 h-30 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-indigo-600 hover:to-indigo-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/sma.png" alt="logo" class="w-16"/>
            <p class="font-roboto font-bold text-xl text-white italic mt-1">Kelas 11</p>
          </div> 
        </div>
        <div class="bg-gradient-to-br from-indigo-400 to-indigo-800 w-52 h-30 p-6 m-3 rounded-lg hover:bg-gradient-to-tl hover:from-indigo-600 hover:to-indigo-800">
          <div class="flex items-center space-x-3">
            <img src="../assets/sma.png" alt="logo" class="w-16"/>
            <p class="font-roboto font-bold text-xl text-white italic mt-1">Kelas 12</p>
          </div> 
        </div>
      </div>
    </div>
  </div>

  <div class="grid justify-center font-quicksand mx-10 mt-20 mb-10 space-y-5">
    <h2 class="grid justify-center font-bold text-center text-3xl">Kenapa Belajar Di Math 4 Dumb</h2>
    <p class="text-center text-md md:text-lg">
      Saatnya bijak memilih sumber belajar. Tak hanya materi yang terjamin,
      <br>
      Math 4 Dumb juga memberikan pembelajaran yang interaktif untuk membantu pembelajaran anda.
    </p>
  </div>
  
  <div class="flex justify-center font-quicksand space-x-10 mb-24">
    <div id="accordion-collapse" data-accordion="collapse" class="w-11/12 md:w-3/12">
      <h2 class="accordion-collapse-heading-1">
        <button type="button" @click="option = 1" data-accordion-target="#accordion-collapse-body-1" aria-expanded="true" aria-controls="accordion-collapse-body-1" class="flex items-center justify-between w-full p-4 border border-b-0 border-gray-200 text-left rounded-t-xl">
          <span class="font-semibold">Kurikulum standar kementerian pendidikan</span>
          <svg data-accordion-icon class="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5"/>
          </svg>
        </button>
      </h2>
      <div id="accordion-collapse-body-1" class="hidden w-full" aria-labelledby="accordion-collapse-heading-1">
        <div class="p-5 border border-b-0 border-gray-200 break-words">
          <p class="">Kurikulum dikembangkan mengikuti dengan standar yang diberikan oleh kementerian pendidikan Indonesia.</p>
          <div class="grid md:hidden justify-center">
            <img src="../assets/kurikulum.png" alt="logo" class="w-52 mt-3"/>
          </div>
        </div>
      </div>
      <h2 class="accordion-collapse-heading-2">
        <button type="button" @click="option = 2" data-accordion-target="#accordion-collapse-body-2" aria-expanded="false" aria-controls="accordion-collapse-body-2" class="flex items-center justify-between w-full p-4 border border-b-0 border-gray-200">
          <span class="font-semibold">Materi interaktif</span>
          <svg data-accordion-icon class="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5"/>
          </svg>
        </button>
      </h2>
      <div id="accordion-collapse-body-2" class="hidden w-full" aria-labelledby="accordion-collapse-heading-2">
        <div class="p-5 border border-b-0 border-gray-200 break-words">
          <p class="">Materi disajikan dengan interaktif untuk dapat memberikan pengalaman belajar yang menyenangkan</p>
          <div class="grid md:hidden justify-center">
            <img src="../assets/interaktif.png" alt="logo" class="w-52 mt-3"/>
          </div>
        </div>
      </div>
      <h2 class="accordion-collapse-heading-3">
        <button type="button" @click="option = 3" data-accordion-target="#accordion-collapse-body-3" aria-expanded="false" aria-controls="accordion-collapse-body-3" class="flex items-center justify-between w-full p-4 border border-gray-200">
          <span class="font-semibold">Belajar fleksibel sesuai jadwal anda</span>
          <svg data-accordion-icon class="w-3 h-3 rotate-180 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5"/>
          </svg>
        </button>
      </h2>
      <div id="accordion-collapse-body-3" class="hidden w-full" aria-labelledby="accordion-collapse-heading-3">
        <div class="p-5 border border-gray-200 break-words">
          <p class="">Belajar kapan pun, di mana pun, secara mandiri. Bebas memilih kelas sesuai minat belajar.</p>
          <div class="grid md:hidden justify-center">
            <img src="../assets/fleksibel.png" alt="logo" class="w-52 mt-3"/>
          </div>
        </div>
      </div>
    </div>
    <div class="hidden md:grid items-center">
      <img v-show="option == 1" src="../assets/kurikulum.png" alt="logo" class="w-52"/>
      <img v-show="option == 2" src="../assets/interaktif.png" alt="logo" class="w-52"/>
      <img v-show="option == 3" src="../assets/fleksibel.png" alt="logo" class="w-52"/>
    </div>
  </div>
  {{cookie}}
</div>
</template>

<script>
import { useAuthStore } from '../stores/authStore'
import { Accordion } from 'flowbite';
import filterSVG from '../assets/filterButton.svg'

export default {
  data(){
    return{
        authStore: useAuthStore(),
        data: null,
        response: null,
        isDown: false,
        startX: null,
        scrollLeft: null,
        all: true,
        sd: false,
        smp: false,
        sma: false,
        option: 1,
        filterSVG,
        cookie: ""
    }
  },
  methods: {
    mousePressed(event){
      this.isDown = true
      this.startX = event.clientX - this.slider.offsetLeft
      this.scrollLeft = this.slider.scrollLeft
    },
    mouseNotActive(event){
      this.isDown = false
    },
    contentDrag(event){
      event.preventDefault()
      if(!this.isDown){return}
      const x = event.pageX - this.slider.offsetLeft
      const scroll = x - this.startX
      this.slider.scrollLeft = this.scrollLeft - scroll
      console.log(`x: ${x}`)
    },
    sdActive(){
      this.all = false
      this.sd = true
      this.smp = false
      this.sma = false
    },
    smpActive(){
      this.all = false
      this.sd = false
      this.smp = true
      this.sma = false
    },
    smaActive(){
      this.all = false
      this.sd = false
      this.smp = false
      this.sma = true
    }
  },
  mounted() {
    // this.getToken()
    this.slider = document.querySelector(".cardScroll")
  }
}
</script>

<style scoped>
.active{
  background-color: #a7f3d0;
}
</style>