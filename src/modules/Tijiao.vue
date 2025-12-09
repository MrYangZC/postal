<template>
  <!--  <el-row type="flex" justify="center">-->
  <div class="aikesi-yang-tijiao-div-layout">
    <div class="one">
      <img src="@/assets/tijiao-xf.png">
    </div>
    <div class="two">
      <img src="@/assets/tijiao-slogan.png">
    </div>
    <div class="thiro">
      <img src="@/assets/tijiao-btn.png" @click="goIndex">
    </div>


  </div>
  <!--  </el-row>-->
</template>

<script>
  export default {
    name: "Tijiao",
    methods: {
      goIndex() {
        this.$router.push({name: "Index"});
      }

    }
  }
</script>

<style scoped lang="scss">
  .aikesi-yang-tijiao-div-layout {
    width: 100%;
    font-size: 16px;
    color: #666;
    display: flex;
    flex-direction: column;
    justify-content: center;



    .one {
      margin-top: 30px;
      text-align: center;
      img {
        width: 80%;
      }
    }

    .two {
      margin-top: 40px;
      text-align: center;
      img {
        width: 80%;
      }
    }

    .thiro {
      margin-top: 50px;
      margin-bottom: 50px;
      text-align: center;
      img {
        width: 60%;
      }
    }

  }
</style>
