<template>
<div>
  <div class="m-4 py-3 lg:pl-80 lg:pr-5 space-y-5">
    <div class="flex justify-between items-center">
      <h1 class=" text-xl xs:text-4xl font-mono font-bold">{{title}}</h1>
      <button class="bg-blue-200 p-2 rounded-lg hover:bg-blue-300" @click="bookmarkMaterial"><img :src="bookmarkSVG" class="w-3 xs:w-6"/></button>
    </div>
    <div class="text-lg text-justify font-quicksand space-y-4">
      <p>
        Halo teman-teman semua sebelum kita memulai petualangan belajar matematika bersama, ada baiknya kita mengetahui terlebih dahulu kenapa kita perlu untuk belajar matematika. Jadi, kenapa sih matematika itu penting???
      </p>
      <div class="bg-teal-100 px-8 py-4 mx-auto rounded-lg">
        <ol class="list-decimal">
          <li>
            <span class="font-semibold">Kemampuan Berpikir Logis: </span>Matematika dapat membentuk dasar pemikiran logis dan keterampilan berhitung.
          </li>
          <li>
            <span class="font-semibold">Keterampilan Hidup Sehari-Hari: </span>Matematika digunakan dalam berbagai aspek kehidupan sehari-hari, seperti berbelanja, mengatur anggaran, mengukur bahan, memasak, dan lain sebagainya.
          </li>
          <li>
            <span class="font-semibold">Dasar untuk Keterampilan Matematika Lebih Lanjut: </span>Pemahaman matematika dasar adalah fondasi penting bagi pemahaman matematika yang lebih kompleks di masa depan.
          </li>
        </ol>  
      </div>
      <p>
        Dari alasan-alasan diatas sekarang kita mengetahui bahwa matematika bukan hanya sekadar kumpulan rumus dan angka. Ini adalah alat penting dalam kehidupan sehari-hari yang membantu kita memecahkan masalah, mengambil keputusan, dan mengembangkan keterampilan berpikir kritis. Dalam pendidikan, matematika adalah fondasi untuk banyak mata pelajaran lainnya, seperti sains, teknologi, dan teknik.
      </p>
      <p>
        Oleh karena matematika sangat penting untuk kehidupan kita, disini kami akan membantu kalian dalam menjelajahi dunia matematika melalui pembelajaran yang interaktif, video pembelajaran, latihan, serta tips untuk memudahkan pembelajaran kalian. So let's dive in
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
      materialId: "1234567890",
      title: "Pengenalan Kelas",
      link: window.location.pathname,
      bookmarkSVG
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