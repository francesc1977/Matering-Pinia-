import { acceptHMRUpdate, defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useDango = defineStore('2.5.1 store-actions',()=>{
  const amount = ref(20) 
  const eatenBalls = ref(0)
  const isEating = ref(false)
  const finishedSticks = computed(() => Math.floor(eatenBalls.value / 3))
  function eatDango() {
    if (amount.value <1 ) return   eatenBalls.value++
    if (eatenBalls.value % 3 === 0 ) {
      amount.value--
    }
  }
  async function startEating() {
    if (amount.value < 1 || isEating.value) return
    isEating.value = true
    do {
      await new Promise(resolve => setTimeout(resolve, 500))
      if (!isEating.value) return
      eatDango()
    } while (amount.value > 0 )
    isEating.value = false
  }
  function stopEating() {
    isEating.value = false
  }
  function reset() {
    amount.value = 20
    eatenBalls.value = 0
    isEating.value = false
  }

  return {amount, eatenBalls, finishedSticks, eatDango, startEating, stopEating, reset}
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useDango, import.meta.hot))
}
