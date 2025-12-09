<template>
  <div id="app">
<!--    <img src="./assets/logo.png">-->
<!--    <router-view/>-->
    {{richText}}
    <el-lw-vue-ueditor-wrap :richText.sync="richText" :oss="oss" ueditorHomeUrl="/static/UEditor/"></el-lw-vue-ueditor-wrap>
    {{richText2}}
    <el-lw-vue-ueditor-wrap :richText.sync="richText2" ueditorHomeUrl="/UEditor/"></el-lw-vue-ueditor-wrap>
    {{richText3}}
    <el-lw-vue-ueditor-wrap :richText.sync="richText3" ueditorHomeUrl="/UEditor/"></el-lw-vue-ueditor-wrap>


  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      oss: {
        region: 'oss-cn-beijing',
        accessKeyId: '',
        accessKeySecret: '',
        bucket: '',
        bucketImageFile: '',
      },
      richText: "123",
      richText2: "123",
      richText3: "123",
    }
  },
}
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /*text-align: center;*/
  /*width: 100vh;*/
  color: #2c3e50;
  margin-top: 0;
}
</style>
