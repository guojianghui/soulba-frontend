<template>
  <div id="userTeamLeadPage">
  <team-card-list :teamList="teamList" />
  <van-empty id="empty" v-if="teamList?.length < 1" description="你没有领导任何队伍"/>
</div>
</template>

<script setup lang="ts">

import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showFailToast} from "vant";

const teamList = ref([]);

/**
 * 搜索队伍
 * @param val
 * @returns {Promise<void>}
 */
const listTeam = async (val = '') => {
  const res = await myAxios.get('/team/list/my/lead', {
    params: {
      searchKeyText: val,
      pageNum: 1,
    }
  });
  // @ts-ignore
  if (res?.code === 0 && res.data){
    teamList.value = res.data;
  } else {
    showFailToast('我领导的队伍展示失败，请刷新重试');
  }
};

// 页面加载时触发一次 加载队伍数据
onMounted(() => {
  listTeam();
});

</script>


<style scoped>
#empty {
  --van-empty-description-font-size: 21px;
  --van-empty-description-padding: 10px;
}
</style>