<template>
  <div id="teamSearchResultPage">
  <team-card-list :teamList="teamList" />
  <van-empty id="searchTeamResulEmpty" v-if="teamList?.length < 1" description="很遗憾！这个关键词没有相应队伍"/>
  </div>
</template>

<script setup lang="ts">

import {useRouter} from "vue-router";
import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import TeamPage from "./TeamPage.vue";

const router = useRouter();
const teamList = ref([]);

// 页面加载时触发一次 加载队伍数据
onMounted(() => {
  searchTeam(searchKeyTextTwoPage,0,[0, 2]);
});

/**
 * 搜索队伍
 * @param val
 * @param status
 * @returns {Promise<void>}
 */
const searchTeam = async (val = '', status = 0, statusArray: number[] = []) => {
  const res = await myAxios.get('/team/list', {
    params: {
      searchKeyText: val,
      pageNum: 1,
      status: status,
      statusArray: statusArray,
    }
  });
  if (res?.code === 0 && res.data){
    teamList.value = res.data;
    if(val === '') {
    } else {
      showSuccessToast('搜索队伍成功')
    }
  } else {
    showFailToast('加载队伍失败，请刷新重试');
  }
};

</script>

<style scoped>
#searchTeamResulEmpty {
  --van-empty-description-font-size: 17px;
  --van-empty-description-padding: 10px;
}
</style>