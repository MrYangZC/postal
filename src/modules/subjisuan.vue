<template>

  <div class="aikesi-yang-subjisuan-div-layout">
    <div class="two">
      <img src="@/assets/edu-kp.png">
    </div>

    <div class="num">
      ¥{{random}}万
    </div>
    <div class="thiro">
      <img src="@/assets/edu-btn01.png" @click="mashangshengqing">
      <img src="@/assets/edu-btn02.png" @click="noshengqing">
    </div>

  </div>
</template>

<script>
  export default {
    name: "subjisuan",
    mounted() {
      window.scrollTo(0, 0);
    },
    methods: {
      mashangshengqing() {
        this.$router.push({name: "Mashangshengqing"});
      },
      noshengqing() {
        this.$router.push({name: "Index"});
      }
    },
    computed: {
      random() {
        return Math.floor(Math.random() * 30) + 1;
      }
    }
  }
</script>

<style scoped lang="scss">
  .aikesi-yang-subjisuan-div-layout {
    color: #666;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background-image: url('../assets/edu-bg.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    -moz-background-size: 100% 100%;

    .two {
      text-align: center;
      position: relative;
      img {
        width: 96%;
      }
    }

    .num {
      font-size: 40px;
      color: #eeeeee;
      /*margin-top: 52px;*/
      position: absolute;
      top: 13%;
      left: 35%;
      /*z-index: 20;*/
    }

    .thiro {
      text-align: center;
      margin-top: 20px;

      img {
        width: 80%;
      }
    }

  }
</style>
