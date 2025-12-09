import Vue from "vue";

/**
 *
 */
export default {
  async postForm(params = {}, config = {}) {

    // let result = await Vue.http.get("/lwtpk-web/organization/teacher/professor/history-lesson-grades", config);
    let result = await Vue.http.post("/postal/submit", params);

    return result;
  },
}
