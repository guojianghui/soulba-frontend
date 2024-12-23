<template>
  <div id="teamSearchResultPage">
  <team-card-list :teamList="teamList" />
  <van-empty id="searchTeamResulEmpty" v-if="teamList?.length < 1" description="很遗憾！这个关键词没有相应队伍"/>
  </div>
</template>

<script setup lang="ts">

import {useRoute} from "vue-router";
import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import {showFailToast, showSuccessToast} from "vant";
import myAxios from "../plugins/myAxios.ts";

const route = useRoute();
const teamList = ref([]);

const searchKey = route.query;
// 页面加载时触发一次 加载队伍数据
onMounted(async () => {

});

</script>

<style scoped>
#searchTeamResulEmpty {
  --van-empty-description-font-size: 17px;
  --van-empty-description-padding: 10px;
}
</style>