<template>
<div>
    <div class="m-4 py-3 lg:pl-80 lg:pr-5 space-y-5">
    <div class="flex justify-between items-center">
        <h1 class=" text-xl xs:text-4xl font-mono font-bold">{{title}}</h1>
        <button class="bg-blue-200 p-2 rounded-lg hover:bg-blue-300" @click="bookmarkMaterial"><img :src="bookmarkSVG" class="w-3 xs:w-6"/></button>
    </div>
    <div class="text-lg text-justify font-quicksand space-y-4">
        <h2 class="font-semibold text-xl">Mari Kita Kenal Lebih Dekat dengan Bilangan Cacah!</h2>
        <p>
        Hei, teman-teman! Sekarang, kita akan berpetualang dalam dunia bilangan cacah. Siapa yang sudah siap? Ayo kita mulai!
        </p>
        <h2 class="font-semibold text-xl">Jadi Bilangan Cacah Itu Apa Sih 🤔??</h2>
        <p>
        Jadi bilangan cacah itu angka yang bisa kita gunakan untuk menghitung jumlah benda, orang atau apapun yang mau kamu hitung. Contohnya: 1, 2, 3, 4, 5, dan seterusnya. Sebelum lebih lanjut mari kita kenalan dengan bilangan cacah dari 1 hingga 10.
        </p>
        <h5 class="flex justify-center font-semibold">Arahkan kursormu ke bilangan cacah untuk kenalan dengannya</h5>
        <div class="flex justify-center space-x-2 font-bold text-2xl">
            
            <button :data-tooltip-target="'tooltip-default' + n" v-for="n in 10" :key=n class="grid justify-center items-center bg-slate-300 w-14 h-14 rounded-lg">{{ n }}</button>

            <div  v-for="(number, index) in angka" :key=index :id="'tooltip-default' + index" role="tooltip" class="absolute z-10 items-center invisible inline-block px-3 py-2 border-2 text-sm font-medium text-white transition-opacity duration-300 bg-slate-800 rounded-lg shadow-sm opacity-0 tooltip">
                Hii! Aku {{number}} 👋🏻
                <div class="tooltip-arrow" data-popper-arrow></div>
            </div>
        </div>
        <h2 class="font-semibold text-xl">Bilangan Cacah di Sekitar Kita</h2>
        <p>
        Coba teman-teman lihat di sekitar kelas atau rumah. Berapa kursi yang ada? Atau berapa buah apel di meja? Kita bisa gunakan bilangan cacah untuk menghitung semuanya!. Sebagai contoh coba kita hitung jari-jari di tangan kita. Jika ada lima jari di tangan kanan, berapa jumlahnya jika ditambahkan dengan lima jari di tangan kiri? Betul, teman-teman, itu 10! Jadi, 5 + 5 = 10.
        </p>
        <h2 class="font-semibold text-xl">Bermain dengan Bilangan Cacah</h2>
        <p>
        Sekarang mari kita latihan untuk menghitung dengan bilangan cacah, dengan bermain game di bawah.
        </p>
        
        <div class="grid justify-items-end">
        <router-link to="/" class="flex items-center justify-center bg-teal-100 rounded-md w-20 mt-2.5 p-2 hover:bg-teal-200">Next<img src="/src/assets/doubleRightArrow.svg" class="w-3 ml-1.5 items-center"></router-link>
        </div>
    </div>
    </div>
</div>
</template>

<script>
import bookmarkSVG from '../assets/bookmarkIcon.svg'
import PostingService from '../service/PostingService'

export default {
    data(){
        return{
            materialId: "1234567891",
            title: "Bilangan Cacah",
            link: window.location.pathname,
            bookmarkSVG,
            angka: ["nol", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh"]
        }
        },
        methods: {
        async bookmarkMaterial(){
            try{
            await PostingService.bookmarks({
                bookmarksId: this.materialId,
                bookmarksTitle: this.title,
                bookmarksLink: this.link
            })
            }catch(error){
            console.log(error)
            }
        } 
    }
}
</script>

<style>

</style>