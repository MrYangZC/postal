<template>
  <!--  <el-row type="flex" justify="center">-->
  <div class="aikesi-yang-index-div-layout">
        <img class="one" src="../assets/index-log.png"/>
<!--        <img class="two" src="../assets/index-top.png"/>-->
<!--        <img class="third" src="../assets/index-slogan.png"/>-->

    <div class="cont-font">
            <img class="one" src="../assets/index-title.png"/>
      <ul class="ul">
        <li @click="checkout('1')" key="1" :class="{'checked':radio==1}">
          <div class="checkout" >
            <div></div>
          </div>
          <span>公务员、事业单位、公立学校、公立医院</span>
        </li>
        <li @click="checkout('2')" key="2" :class="{'checked':radio==2}">
          <div class="checkout">
            <div></div>
          </div>
          <span>电信、电力、烟草、港务、盐务、其他央企</span>
        </li>

        <li @click="checkout('3')" key="3" :class="{'checked':radio==3}">
          <div class="checkout">
            <div></div>
          </div>
          <span>银行</span>
        </li>

        <li @click="checkout('4')" key="4" :class="{'checked':radio==4}">
          <div class="checkout">
            <div></div>
          </div>
          <span>其他（500强企业、当地知名上市公司，私立医院，学校，国企，其他金融行业等）</span>
        </li>

      </ul>
      <el-input v-model="inputValue" v-show="radio==4"
                placeholder="请输入名称"></el-input>

            <img class="btn01" src="../assets/index-btn01.png" @click="calculate"/>
            <!--    <img src="../../assets/index-bg.png" />-->
<!--            <img class="btn02" src="../assets/index-btn02.png"/>-->
            <img class="btn03" src="../assets/index-wenzi.png"/>
    </div>

  </div>
  <!--  </el-row>-->
</template>

<script>
  export default {
    name: "index",
    data() {
      return {
        radio: 0,
        inputValue: ''
      }
    },
    methods: {
      checkout(val) {
        this.radio = val;
      },
      calculate() {
        if (this.radio == 4 && !this.inputValue && '' == this.inputValue) {
          this.$message.info("请输入公司名称")
          return;
        }
        if (this.radio == 0) {
          this.$message.info("请选择工作单位类型")
          return;
        }
        this.$router.push({
          path: "/calculate",
          query: {
            id: this.radio
          }

        })
        ;
      }
    }
  }
</script>

<style scoped lang="scss">
  .aikesi-yang-index-div-layout {
    width: 100%;
    display: grid;
    text-align: center;
    justify-content: center;
    img {
      max-width: 100%;
    }

    .one {
      /*margin-left: 5vh;*/
    }

    .two {
      /*margin-left: 2vh;*/
      margin-top: 20px;
    }

    .third {
      margin-left: 5vh;
      margin-top: 20px;
    }

    .cont-font {
      background-image: url('../assets/index-bg.png');
      background-repeat: no-repeat;
      background-size: 100% 100%;
      -moz-background-size: 100% 100%;
      width: 100vh;
      /*margin-left: 5vh;*/
      width: auto;

      .one {
        width: 90%;
        margin-left: 2vh;
        padding-top: 12vh;
      }

      .ul {
        margin-top: 3vh;
        list-style-type: none;
        font-size: 16px;
        line-height: 2;
        /*display: flex;*/
        li {
          display: flex;
          margin-right: 5px;
          text-align: left;

          .checkout {
            cursor: pointer;
            min-width: 16px;
            height: 16px;
            border-radius: 100%;
            border: 1px solid red;
            margin-top: 8px;
            margin-right: 5px;
            /*background-color: red;*/

          }

          span {
            padding-left: 5px;
          }
        }
        .checked{
          .checkout{
            background-color: red;
            div{
              height: 14px;
              margin-left: 4px;
              width: 8px;
              border-radius: 0%;
              /*top: 0px;*/
              transform: rotate(45deg);
              background-color: transparent;
              border-bottom: 2px solid #ffffff;
              border-right: 2px solid #ffffff;
            }
          }
          span{
            /*color: #226cfb;*/
          }
        }

      }

      .el-input{
        width:270px;
        margin-left: 50px;
      }

      .btn01 {
        margin-top: 5vh;
        width: 80%;
        /*margin-left: 5vh;*/
        cursor: pointer;
      }

      .btn02 {

      }

      .btn03 {

      }
    }

    /*    .button-div {
          position: absolute;
          z-index: 300;
          top: 205vh;
          !*right: calc(calc(100% - 1080px) / 2);*!
          height: 150px;
          width: 90vh;
          !*border: 1px solid blue;*!
        }*/
  }

</style>
