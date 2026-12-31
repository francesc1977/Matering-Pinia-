// import { defineStore } from 'pinia'

/* export const useDangoShop = defineStore('2.4.1 store-getters', {
  //state: () => ({ amount: 0 }),
}) */

 import { acceptHMRUpdate, defineStore } from 'pinia'
 import { computed, ref } from 'vue'
 
 export const useDangoShop = defineStore('2.4.1 store-state',()=>{
   // ...
 
   const amount = ref(0)
   const totalPrice = computed(() => amount.value * DANGO_PRICE)
   const discontedPrice = computed(() => {
    if (amount.value < 3) return Math.ceil(totalPrice.value)
    if (amount.value < 5) return Math.ceil(totalPrice.value*0.9)
    if (amount.value < 10) return Math.ceil(totalPrice.value*0.85)
  
    return Math.ceil(totalPrice.value*0.8)
   })
   const savedMoney = computed(() => totalPrice.value - discontedPrice.value)
   const hasDiscount = computed(() => amount.value >= 3)

   

  
  

 

 
    return {amount, totalPrice, discontedPrice, savedMoney, hasDiscount}
   
   }) 

// Do not change this value, you will need it
const DANGO_PRICE = 350

if (import.meta.hot){
  import.meta.hot.accept(acceptHMRUpdate(useDangoShop, import.meta.hot))
}
