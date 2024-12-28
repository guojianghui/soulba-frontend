<template>
  <div id="teamPage">
  <van-search
      v-model="searchKeyText"
      show-action
      shape="round"
      placeholder="通过队名查找相似队伍"
  >
    <template #action>
      <div>
        <van-icon name="search" size="25"
                  color="#579CE2"
                  id="searchTeamIcon"
                  @click="searchTeam"/>
      </div>
    </template>
  </van-search>
    <van-button plain
                v-if="!showTab"
                block
                @click="stopSearch"
                type="primary"
                id="stopSearch"
    >停止查找</van-button>
  <van-tabs v-if="showTab" v-model:active="activeName" @change="onTabChange">
    <van-tab title="公开队伍" name="public" />
    <van-tab title="加密队伍" name="secret" />
  </van-tabs>
  <div style="margin-bottom: 5px"/>
  <team-card-list @popUpFlag="popUpFlag" @pop-teamId="popTeamId" @popTeamHasJoinNum="popTeamHasJoinNum" :teamList="teamList" v-if="showTeamCard"/>
  <van-empty id="empty"
             v-if="teamList?.length < 1"
             description="页面加载中 请稍候..."/>
  <van-empty id="empty"
             v-if="!showTeamCard"
             description="抱歉！无结果"/>
  </div>
  <!-- 顶部弹出队伍成员 -->
  <van-popup
      v-model:show="showPopUpUserTeamJoinFlag"
      @open="viewTeamUser(viewTeamId)"
      position="top"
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
    <van-button plain
                block
                @click="closeMemberList"
                type="primary"
                id="closeMemberList"
                v-if="teamHasJoinNum > 5"
    >关闭成员列表</van-button>
  </van-popup>
</template>

<script setup lang="ts">

import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showFailToast, showSuccessToast, showToast} from "vant";
import {useRouter} from "vue-router";
import UserCardList from "../components/UserCardList.vue";

// @ts-ignore
const router = useRouter();
const activeName = ref('public');
const teamList = ref([]);
const searchKeyText = ref('');
const showTab = ref(true);
const showTeamCard = ref(true);

const userLoading = ref<boolean>(true);
// 弹窗传值
const showPopUpUserTeamJoinFlag = ref();
const viewTeamId = ref();
const teamHasJoinNum = ref();
const popUpFlag=(data:any) => {
  showPopUpUserTeamJoinFlag.value = data;
}
const popTeamId = (dataTwo:any) => {
  viewTeamId.value = dataTwo;
}
const popTeamHasJoinNum = (dataThree:any) => {
  teamHasJoinNum.value = dataThree;
}

const viewTeamUserList = ref([]);

/**
 * 标签页切换查询状态
 * @param name
 */
const onTabChange = (name) => {
  // 公开队伍
  if(name === 'public') {
    listTeam('', 0);
  } else {
    // 加密队伍
    listTeam('', 2);
  }
}

// 关闭队伍成员列表弹窗
const closeMemberList = () => {
  showPopUpUserTeamJoinFlag.value = false;
}

/**
 * 搜索队伍
 * @param val
 * @param status
 * @returns {Promise<void>}
 */
const listTeam = async (val = '', status = 0) => {
  const res = await myAxios.get('/team/list', {
    params: {
      searchKeyText: val,
      pageNum: 1,
      status: status,
    }
  });
  // @ts-ignore
  if (res?.code === 0 && res.data){
    teamList.value = res.data;
  } else {
    showFailToast('加载队伍失败，请刷新重试');
  }
};

// 页面加载时触发一次 加载队伍数据
onMounted(() => {
  listTeam('',0);
});

/**
 * 根据关键词搜索队伍
 */
const searchTeam = async () => {
  showTab.value = false;
  const res = await myAxios.get('/team/list/search', {
    params: {
      searchKeyText: searchKeyText.value,
    }
  });
  // @ts-ignore
  if (res?.code === 0 && res.data){
    teamList.value = res.data;
    showSuccessToast('搜索队伍成功')
  } else {
    showTeamCard.value = false;
    showToast('很遗憾！没有相似队名的队伍');
  }
}

/**
 * 停止搜索
 */
const stopSearch = () => {
  location.reload();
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
</script>

<style scoped>
#empty {
  --van-empty-description-font-size: 21px;
  --van-empty-description-padding: 10px;
}
#searchTeamIcon {
  margin-top: 12px;
  padding-right: 3px;
}
#stopSearch {
  font-size: 17px;
  opacity: 78%;
  --van-button-border-width: 2px;
}
#closeMemberList {
  font-size: 20px;
  color: #f03f53;
  --van-button-border-width: 1.5px;
}
</style>