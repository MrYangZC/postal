<template>
  <div class="aikesi-yang-jishuqi-div-layout">
    <div class="one" @click="jian">
      <div></div>
    </div>
    <div style="margin-left: 5px">
      <input v-model="num" style="border: 0px;outline:none;cursor: pointer; width: 60px" type="text" @change="numberChange"></input>
    </div>
    <div class="two" @click="jia">
      <div class="a"></div>
      <div class="b"></div>

    </div>
  </div>
</template>

<script>
  export default {
    name: "jishuqi",
    props: {
      numProp: {
        type: Number,
        default: 0
      }
    },
    data() {
      return {
        num: 0,
      }

    },
    mounted() {
      if (Number(this.numProp) > 0)
        this.num = Number(this.numProp)
    },
    methods: {
      jian() {
        if (this.num > 0) {
          this.num = Number(this.num) - 500;
        }
        if (this.num < 0) {
          this.num = 0;
        }

      },
      jia() {
        this.num = Number(this.num) + 500;
      },
      numberChange(e) {
        if (!Number(this.num) || this.num < 0) {
          this.num = 0;
        }
      }
    }
  }
</script>

<style scoped lang="scss">
  .aikesi-yang-jishuqi-div-layout {
    .one {
      cursor: pointer;
      width: 20px;
      height: 20px;
      border-radius: 100%;
      border: 1px solid #b48f5b;
      margin-top: 12px;

      div {
        border: 1px solid #ffffff;
        background: #b48f5b;
        width: 13px;
        height: 4px;
        margin-top: 7px;
        margin-left: 3px;
      }
    }

    .two {
      cursor: pointer;
      margin-top: 12px;
      width: 20px;
      height: 20px;
      border-radius: 100%;
      border: 1px solid #b48f5b;

      .a {
        margin-top: 8px;
        margin-left: 3px;
        width: 13px;
        border: 1px solid #b48f5b;
      }

      .b {
        margin-left: 3px;
        margin-top: -2px;
        width: 14px;
        transform: rotate(90deg);;
        border: 1px solid #b48f5b;
      }
    }
  }
</style>
