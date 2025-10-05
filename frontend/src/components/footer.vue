<template>
    <footer class="border-t">
        <section class="flex justify-between mx-8 my-3">
            <div class="grid justify-center">
                <router-link to="/" class="flex items-center">
                    <img src="../assets/math_logo.png" alt="logo" class="h-11"/>
                    <div class="hidden text-3xl font-roboto space-x-1.5  ml-2 xs:flex">
                        <div class="font-bold italic text-emerald-800" >Math</div>
                        <div class="font-bold italic text-green-600">4</div>
                        <div class="font-bold italic text-emerald-800">Dumb</div>
                    </div>
                </router-link>
            </div>
            <div class="grid grid-cols-2 gap-8 font-quicksand">
                <div>
                    <h2 class="font-bold">RESOURCES</h2>
                    <ul>
                        <li>
                            <router-link to="">Material</router-link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h2 class="font-bold">FOLLOW US</h2>
                    <ul>
                        <li>
                            <router-link to="">Github</router-link>
                        </li>
                        <li>
                            <router-link to="">Linkedin</router-link>
                        </li>
                        <li>
                            <router-link to="">Instagram</router-link>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    </footer>
</template>

<script>
export default {

}
</script>

<style>

</style>