<template>
  <!--  <div><i class="el-icon-arrow-left" @click="back"></i> </div>-->

  <!--  <el-row type="flex" justify="center">-->
  <div class="aikesi-yang-calculate-div-layout">
    <div class="header">
      <i class="el-icon-arrow-left" @click="back"></i>
      <span>试算</span>
    </div>
    <div class="one">
      <div style="">
        <span>是否有房贷及信用卡透支</span>
      </div>
      <div>
        <el-radio-group v-model="radio1">
          <el-radio :label="1" :key="1">是</el-radio>
          <el-radio :label="2" :key="2">无</el-radio>
        </el-radio-group>
      </div>
    </div>
    <div class="one">
      <div>
        <span>是否有其他负债</span>
      </div>
      <div>
        <el-radio-group v-model="radio2">
          <el-radio :label="1" :key="1">是</el-radio>
          <el-radio :label="2" :key="2">无</el-radio>
        </el-radio-group>

      </div>
    </div>

    <div class="divide"></div>
    <div class="two" v-show="rdC==3">
      <div>
        <span> 现任职务</span>
      </div>
      <div>
        <el-select v-model="value1" placeholder="请选择">
          <el-option
            v-for="item in options1"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </div>
    </div>
    <div class="two">
      <div>
        <span> 职位</span>
      </div>
      <div>
        <el-select v-model="value" placeholder="请选择">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </div>
    </div>
    <div class="divide" style="height:30px;line-height: 30px;padding-left: 10px">
      <span>请选择额度测算方式</span>
    </div>
    <div class="third">
      <span>单人申请</span>
      <el-radio></el-radio>
    </div>
    <div class="divide" style="height:30px;line-height: 30px;padding-left: 10px">
      <span>收入</span>
    </div>
    <div class="four">
      <div>
        <span v-if="rdC==1" > 首次参加工作时间</span>
        <span v-else > 进入现单位时间</span>
      </div>
      <div>
        <el-date-picker
          style="font-size: 16px"
          v-model="time"
          type="month"
          placeholder="选择日期">
        </el-date-picker>
      </div>
    </div>
    <div class="four">
      <div>
        <em style="font-style: normal;">月收入<em style="color: #b48f5b;font-style: normal">(税前，含公积金)</em></em>
      </div>
      <div>
        <jishuqi :num-prop="numProp" key="2" style="padding-right: 10px"></jishuqi>
      </div>
    </div>
    <div class="four">
      <div class="suzhouji">
        <span>是否本地户籍</span>
      </div>
      <div>
        <el-radio-group v-model="radio3">
          <el-radio :label="1" :key="1">是</el-radio>
          <el-radio :label="2" :key="2">否</el-radio>
        </el-radio-group>
      </div>
    </div>
    <div class="divide" style="height:30px;line-height: 30px;padding-left: 10px">
      <span>负债</span>
    </div>
    <div class="five">
      <div>
               <span>
            其他贷款合计
          </span>
      </div>
      <div>
        <jishuqi key="1" style="padding-right: 10px"></jishuqi>
      </div>
    </div>
    <div>
      <span style="font-size: 16px;line-height: 30px;color: #b48f5b;margin-left: 10px">  提示：除房贷、信用卡透支外其他贷款余额合计</span>
    </div>
    <div class="six">
      <div>
        <img src="@/assets/two-btn01.png" style="margin-top: 60px" @click="subjisuan">
      </div>
      <div>
        <img src="@/assets/two-slogan.png" style="margin-top: 40px;margin-bottom: 40px">
      </div>

    </div>

  </div>
  <!--  </el-row>-->


</template>

<script>
  import Jishuqi from "./jishuqi";

  export default {
    name: "calculate",
    components: {Jishuqi},

    data() {
      return {
        rdC: 0,
        radio1: 0,
        radio2: 0,
        radio3: 0,
        time: '',
        options: [{
          value: '1',
          label: '普通职员'
        }, {
          value: '2',
          label: '中层管理'
        }, {
          value: '3',
          label: '高层管理'
        },],
        options1: [{
          value: '1',
          label: '客户经理'
        }, {
          value: '2',
          label: '其他'
        }],
        value: '',
        value1: '',
        numProp: 11000
      }
    },
    mounted() {
      window.scrollTo(0, 0);
      let q = this.$route.query;
      if (q && q.id && Number(q.id)) {
        this.rdC = Number(q.id);
      }
      // this.$router.afterEach((to, from, next) => {
      //
      // })
    },
    methods: {
      back() {
        this.$router.push({name: "Index"});
      },
      timeChange(date, dateString) {
        this.time = dateString;
      },
      subjisuan() {
        if (this.radio1 == 0) {
          this.$message.info("请选择是否有房贷及信用卡债务")
          return
        }
        if (this.radio2 == 0) {
          this.$message.info("请选择是否有房贷及信用卡透支外的其他债务")
          return
        }
        if (!this.value && '' == this.value) {
          this.$message.info("请选择现任职位")
          return;
        }
        if (!this.time && '' == this.time) {
          this.$message.info("请选择工作时间")
          return;
        }
        if (this.radio3 == 0) {
          this.$message.info("请选择是否是苏州籍")
          return
        }
        this.$router.push({name: "Subjisuan"});
      }
    }
  }
</script>

<style scoped lang="scss">
  .aikesi-yang-calculate-div-layout {
    /*max-width: 1080px;*/
    width: 100%;
    font-size: 16px;
    color: #666;
    display: flex;
    flex-direction: column;
    justify-content: center;
    /*border: 1px solid red;*/
    /*text-align: left;*/

    .header {
      background-color: #b99767;
      height: 40px;
      /*text-align: center;*/
      line-height: 40px;
      font-size: 20px;
      color: #fff9dd;

      .el-icon-arrow-left {
        margin-left: 30px;
        /*text-align: left;*/
      }

      span {
        /*margin-left: 40vh;*/
        margin-left: 40%;
        text-align: center;
      }
    }

    .one {
      display: flex;
      justify-content: space-between;
      text-align: left;
      border-bottom: 1px solid #eeeeee;

      div {
        line-height: 40px;
        padding-left: 10px;

        span {
          display: block;
          /*min-width: 60vh;*/
          /*max-width: 800px;*/
        }

        /deep/ .el-radio__label {
          font-size: 16px !important;
          display: inline;

        }

        /deep/ .el-radio__inner {
          width: 20px;
          height: 20px;
          border-radius: 100%;

        }

        /deep/ .el-radio__inner::after {
          height: 16px;
          left: 6px;
          width: 9px;
          border-radius: 0%;
          top: -2px;
          transform: rotate(45deg);
          background-color: transparent;
          border-bottom: 2px solid #ffffff;
          border-right: 2px solid #ffffff;
          /*border-top: 0px;*/
        }

        /deep/ .el-radio__input.is-checked .el-radio__inner, .el-radio__input.is-indeterminate .el-radio__inner {
          background-color: #b48f5b;
          border-color: #b48f5b;
        }
        /deep/ .el-radio__input.is-checked+.el-radio__label{
          color: black;
        }
        .el-radio-group {
          display: flex;
          justify-content: center;
          text-align: left;
          padding-right: 10px;
          /*width: 900px;*/

          .el-radio {
            line-height: 40px;
          }
        }

      }
    }

    .divide {
      height: 25px;
      background: #ededed;
    }

    .two {
      display: flex;
      justify-content: space-between;
      text-align: left;
      border-bottom: 1px solid #eeeeee;

      div {
        line-height: 40px;
        padding-left: 10px;

        span {
          display: inline-block;
        }

        .el-select {
          padding-right: 10px;
        }

      }
    }

    .third {
      line-height: 40px;
      padding-left: 10px;
      display: flex;
      justify-content: space-between;
      /*span {*/
      /*  display: inline-block;*/
      /*  min-width: 75vh;*/
      /*}*/
      .el-radio {
        padding-right: 10px;
      }

      /deep/ .el-radio__inner {
        width: 20px;
        height: 20px;
        border-radius: 100%;
      }

      /deep/ .el-radio__inner::after {
        height: 16px;
        left: 6px;
        width: 9px;
        border-radius: 0%;
        top: -2px;
        transform: rotate(45deg);
        background-color: transparent;
        border-bottom: 2px solid #ffffff;
        border-right: 2px solid #ffffff;
        /*border-top: 0px;*/
      }

      /deep/ .el-radio__input.is-checked .el-radio__inner, .el-radio__input.is-indeterminate .el-radio__inner {
        background-color: #b48f5b;
        border-color: #b48f5b;
      }
      /deep/ .el-radio__input.is-checked+.el-radio__label{
        color: black;
      }
      .el-radio {
        line-height: 40px;
      }
    }

    .four {
      display: flex;
      justify-content: space-between;
      text-align: left;
      border-bottom: 1px solid #eeeeee;

      div {
        line-height: 40px;
        padding-left: 10px;
        display: flex;

        /deep/ .el-input {
          /*margin-left: 30vh;*/
          width: 200px;
          margin-top: 10px;
          padding-right: 10px;

          /deep/ .el-input__prefix {
            display: none !important;
          }
        }

        /deep/ .ant-calendar-picker-icon {
          display: none;
        }


        /deep/ .el-radio__label {
          font-size: 16px !important;
          display: inline;

        }

        /deep/ .el-radio__inner {
          width: 20px;
          height: 20px;
          border-radius: 100%;

        }

        /deep/ .el-radio__inner::after {
          height: 16px;
          left: 6px;
          width: 9px;
          border-radius: 0%;
          top: -2px;
          transform: rotate(45deg);
          background-color: transparent;
          border-bottom: 2px solid #ffffff;
          border-right: 2px solid #ffffff;
          /*border-top: 0px;*/
        }

        /deep/ .el-radio__input.is-checked .el-radio__inner, .el-radio__input.is-indeterminate .el-radio__inner {
          background-color: #b48f5b;
          border-color: #b48f5b;
        }
        /deep/ .el-radio__input.is-checked+.el-radio__label{
          color: black;
        }
        .el-radio-group {
          display: flex;
          justify-content: center;
          text-align: left;
          padding-right: 10px;

          .el-radio {
            line-height: 40px;
          }
        }
      }
    }


    .five {
      display: flex;
      justify-content: space-between;
      text-align: left;
      border-bottom: 1px solid #eeeeee;

      div {
        line-height: 40px;
        padding-left: 10px;
        display: flex;

        span {
          display: inline-block;
          /*min-width: 60vh;*/
        }
      }


    }

    .six {
      /*height: 620px;*/
      background: #ededed;
      text-align: center;

      img {
        width: 80%;
      }
    }

  }
</style>
<style >
  /*.el-radio__input.is-checked+.el-radio__label{*/
  /*  color: black;*/
  /*}*/
</style>
