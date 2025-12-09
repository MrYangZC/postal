import Vue from 'vue'
import Router from 'vue-router'
import Index from '@/modules/index'
import Calculate from '@/modules/calculate'
import Subjisuan from '@/modules/subjisuan'
import Mashangshengqing from '@/modules/mashangshengqing'
import Tijiao from '@/modules/tijiao'


Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      name: 'Index',
      component: Index
    },
    {
      path: '/calculate',
      name: 'Calculate',
      component: Calculate
    },
    {
      path: '/subjisuan',
      name: 'Subjisuan',
      component: Subjisuan
    }, {
      path: '/mashangshengqing',
      name: 'Mashangshengqing',
      component: Mashangshengqing
    }, {
      path: '/tijiao',
      name: 'Tijiao',
      component: Tijiao
    },
  ]
})
