import {ref, computed} from 'vue'
import {defineStore} from 'pinia'

export const useCountStore= defineStore('counter',()=>{
  const n =ref(0)
  const increment=(amount=1)=>{
    n.value+=amount
  }
  const double =computed(()=>n.value*2)

  return {n,double,increment}
})