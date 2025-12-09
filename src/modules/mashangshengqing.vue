<template>
  <!--  <el-row type="flex" justify="center">-->
  <div class="aikesi-yang-shengqing-div-layout">
    <div class="header">
      <i class="el-icon-arrow-left" @click="back"></i>
      <span>填写个人信息</span>
    </div>
    <div class="divide" style="height:30px;line-height: 30px;padding-left: 10px">
      <span>请留下您的个人信息</span>
    </div>
    <div class="one">
      <div>
        <span>姓名</span>
      </div>
      <div>
        <el-input v-model="name" placeholder="请输入您的姓名" @blur="nameChange"></el-input>
      </div>
    </div>
    <div class="one">
      <div>
        <span>手机号</span>
      </div>
      <div>
        <el-input v-model="phone" placeholder="请输入您的手机号" @blur="telephoneNumber"></el-input>

      </div>
    </div>

    <div class="divide"></div>
    <div class="two">
      <div><span> 支行区域 </span></div>
      <div>
        <el-select v-model="value" placeholder="请选择" @change="handleProvinceChange">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </div>
    </div>
    <div class="two">
      <div><span> 经办支行</span></div>
      <div>
        <el-select v-model="value2" placeholder="请选择">
          <el-option
            v-for="item in options2"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </div>
    </div>
    <div class="divide">
    </div>
    <div class="third">
      <div>
        <em style="font-style: normal;">推荐代码<em style="font-style: normal;color: #b48f5b;">（非必填）</em></em>
      </div>
      <div>
        <el-input v-model="value3" placeholder="请输入您的推荐代码"></el-input>
      </div>
    </div>
    <div class="divide">
    </div>
    <div class="five">
      <div> <span>
            预约至网点签单时间
          </span>
      </div>
      <div>
        <el-date-picker
          style="font-size: 16px;
    width: 180px;
    padding-top: 10px;
 margin-right: 10px"
          format="yyyy-MM-dd HH:mm"
          v-model="time"
          type="datetime"
          placeholder="选择日期时间">
        </el-date-picker>
      </div>
    </div>
    <div>
      <span style="font-size: 16px;color: #b48f5b;margin-left: 10px">  提示：需要提供身份证、户口本、收入证明等材料，请留足准备材料时间。</span>
    </div>
    <div class="six">
      <img src="@/assets/shengqing-btn.png" @click="tijiao">
    </div>

  </div>
  <!--  </el-row>-->
</template>

<script>
  import Submit from "./../services/submit"

  export default {
    name: "mashangshengqing",
    data() {
      return {
        name: '',
        phone: '',
        options: [
          {value: 'lz', label: '兰州市'},
          {value: 'jyg', label: '嘉峪关市'},
          {value: 'jc', label: '金昌市'},
          {value: 'by', label: '白银市'},
          {value: 'ts', label: '天水市'},
          {value: 'jq', label: '酒泉市'},
          {value: 'zy', label: '张掖市'},
          {value: 'ww', label: '武威市'},
          {value: 'dx', label: '定西市'},
          {value: 'ln', label: '陇南市'},
          {value: 'pl', label: '平凉市'},
          {value: 'qy', label: '庆阳市'},
          {value: 'lx', label: '临夏回族自治州'},
          {value: 'gn', label: '甘南藏族自治州'},
        ],
        options2: [],
        value: '',
        value2: '',
        value3: '',
        options3: {
          lz: [
            {value: 'gjz', label: '耿家庄支行'},
            {value: 'jyl', label: '庆阳路支行'},
            {value: 'jnl', label: '静宁路支行'},
            {value: 'xgzh', label: '西固支行'},
            {value: 'tlxc', label: '铁路新村支行'},
            {value: 'an', label: '安宁支行'},
            {value: 'db', label: '东部支行'},
            {value: 'gc', label: '广场支行'},
            {value: 'lx', label: '临夏路支行'},
          ],
          jyg: [
            {value: 'xhzl', label: '新华中路支行'},
            {value: 'gc', label: '广场支行'},
            {value: 'hcl', label: '和诚路支行'},
          ],
          jc: [
            {value: 'jc', label: '金昌支行'},
          ],
          by: [
            {value: 'by', label: '白银支行'},
          ],
          ts: [
            {value: 'ts', label: '天水支行'},
          ],
          jq: [
            {value: 'jq', label: '酒泉支行'},
          ],
          zy: [
            {value: 'zy', label: '张掖支行'},
          ],
          ww: [
            {value: 'ww', label: '武威支行'},
          ],
          dx: [
            {value: 'dx', label: '定西支行'},
          ],
          ln: [
            {value: 'ln', label: '陇南支行'},
          ],
          pl: [
            {value: 'pl', label: '平凉支行'},
          ],
          qy: [
            {value: 'qy', label: '庆阳支行'},
          ],
          lx: [
            {value: 'lx', label: '临夏支行'},
          ],
          gn: [
            {value: 'gn', label: '甘南支行'},
          ],

        },
        time: '',
      }
    },
    mounted() {
      window.scrollTo(0, 0);
    },
    methods: {
      handleProvinceChange() {
        this.value2 = '';
        this.options2 = this.options3[this.value]
        // this.value2 = this.options3[value][0]
      },
      telephoneNumber() {
        if (this.phone && (!(/^((0\d{2,3}-\d{7,8})|(1[3584]\d{9}))$/).test(this.phone))) {
          this.phone = '';
          this.$message.info('请输入正确的电话号码')
        } else {
          this.phone = value;
        }
      },
      nameChange() {
        var reg = /^[\u4E00-\u9FA5\uf900-\ufa2d·s]{2,20}$/;//验证姓名正则
        if (this.name && (!(/^[\u4E00-\u9FA5\uf900-\ufa2d·s]{2,20}$/).test(this.name))) {
          this.name = '';
          this.$message.info('请输入正确中文名')
        } else {
          this.name = value;
        }
      },

      tijiao() {
        if (this.name == '') {
          this.$message.info("请输入你的姓名")
          return
        }
        if (this.phone == '') {
          this.$message.info("请输入你的手机号码")
          return
        }
        if (this.value == '') {
          this.$message.info("请选择一个经办支行")
          return
        }
        if (this.value2 == '') {
          this.$message.info("请选择一个经办支行")
          return
        }
        if (this.time == '') {
          this.$message.info("请填写预约至网点签单时间")
          return
        }
        let t = this.options.find(n => n.value == this.value);
        let promise = this.options3[this.value].find(n => n.value == this.value2);

        let json = {
          name: this.name,
          phone: this.phone,
          area: t.label,
          branch: promise.label,
          code: this.value3,
          time: this.time,
        }
        let that = this;
        Submit.postForm(json).then(function (res) {
          that.$router.push({name: "Tijiao"});
        }, function (erro) {
          that.$message.error("系统异常,请稍后再试")
        })


      },
      back() {
        this.$router.go(-1);
      }

    }
  }
</script>

<style scoped lang="scss">
  .aikesi-yang-shengqing-div-layout {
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
        margin-left: 30%;
        text-align: center;
      }
    }

    .one {
      display: flex;
      justify-content: space-between;
      text-align: left;
      border-bottom: 1px solid #eeeeee;

      .el-input {
        padding-top: 10px;
        padding-right: 10px;
        width: 200px;

        /deep/ .el-input__inner {
          border: none;
        }
      }

      div {
        line-height: 40px;
        padding-left: 10px;
        display: flex;

        span {
          display: inline-block;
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

      .el-select {
        margin-right: 10px;
      }

      div {
        line-height: 40px;
        padding-left: 10px;
        display: flex;

        span {
          display: inline-block;
        }
      }

    }

    .third {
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
        }

        .el-input {
          width: 150px;
          padding-right: 10px;
          padding-top: 10px;

          /deep/ .el-input__inner {
            border: none;
          }

        }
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

        span {
          display: inline-block;
          /*min-width: 50vh;*/
        }


      }
    }

    .five {
      display: flex;
      justify-content: space-between;
      text-align: left;
      border-bottom: 1px solid #eeeeee;

      /deep/ .el-input__icon {
        display: none;
      }

      div {
        line-height: 40px;
        padding-left: 10px;
        display: flex;

        span {
          display: inline-block;
        }
      }


    }

    .six {
      margin-top: 60px;
      text-align: center;
      margin-bottom: 40px;

      img {
        width: 80%;
      }
    }
  }
</style>
