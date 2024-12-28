<template>
  <div id="userTeamLeadPage">
  <team-card-list @popUpFlag="popUpFlag" @pop-teamId="popTeamId" @popTeamHasJoinNum="popTeamHasJoinNum" :teamList="teamList"/>
  <van-empty id="empty" v-if="teamList?.length < 1" description="你没有领导任何队伍"/>
</div>
  <!-- 顶部弹出队伍成员 -->
  <van-popup
      v-model:show="showPopUpFlag"
      @open="viewTeamUser(viewTeamId)"
      position="bottom"
      round
      destroy-on-close="true"
      id="closeMemberList"
  >
    <van-button plain
                block
                @click="closeMemberList"
                type="primary"
                id="closeMemberList"
    >关闭成员列表</van-button>
    <user-card-list :userList="viewTeamUserList" :userLoading="userLoading"/>
  </van-popup>
</template>

<script setup lang="ts">

import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import UserCardList from "../components/UserCardList.vue";
import {showFailToast} from "vant";

const teamList = ref([]);

const userLoading = ref<boolean>(true);

// 弹窗传值
const showPopUpFlag = ref<boolean>(false);
const viewTeamId = ref();
const teamHasJoinNum = ref();
const popUpFlag=(data:any) => {
  showPopUpFlag.value = data;
}
const popTeamId = (dataTwo:any) => {
  viewTeamId.value = dataTwo;
}
const popTeamHasJoinNum = (dataThree:any) => {
  teamHasJoinNum.value = dataThree;
}

const viewTeamUserList = ref([]);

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
  } else {}
};

// 关闭队伍成员列表弹窗
const closeMemberList = () => {
  showPopUpFlag.value = false;
}

/**
 * 展示队伍成员
 * @param viewTeamId
 */
const viewTeamUser = async (viewTeamId: number) => {
  userLoading.value = true;
  let userListData;
  userListData = await myAxios.get('/user/team/members', {
    params: {
      viewTeamId: viewTeamId,
    },
  })
      .then(function (response) {
        console.log('/user/match succeed',response);
        return response?.data;
      })
      .catch(function (error) {
        console.log('/user/match error',error);
        showFailToast('展示队伍成员伙伴失败');
      });
  // @ts-ignore
  if (userListData){
    userListData.forEach(user => {
      if (user.tags){
        user.tags = JSON.parse(user.tags);
      }
    })
    viewTeamUserList.value = userListData;
  }
  userLoading.value = false;
}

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
#closeMemberList {
  font-size: 20px;
  color: #f03f53;
  --van-button-border-width: 1.5px;
}
</style>