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
  <team-card-list @popUpFlag="popUpFlag" @pop-teamId="popTeamId" :teamList="teamList" v-if="showTeamCard"/>
  <van-empty id="empty"
             v-if="teamList?.length < 1"
             description="页面加载中 请稍候..."/>
  <van-empty id="empty"
             v-if="!showTeamCard"
             description="抱歉！无结果"/>
  </div>
  <!-- 顶部弹出-"查看成员" -->
  <van-popup
      v-model:show="showPopUpUserTeamJoinFlag"
      @open="viewTeamUser(viewTeamId)"
      position="top"
      round
      closeable
      close-icon="clear"
      destroy-on-close="true"
      id="closeMemberList"
  >
    <user-card-list @popUp="popUp" @pop-user="popUser" :userList="viewTeamUserList"/>
  </van-popup>


  <!-- 底部弹出-"了解我" -->
  <van-popup
      v-model:show="showPopUpIndex"
      @open="listUserTeam(showUser.id)"
      position="bottom"
      closeable
      close-icon="clear"
      @close="activeNamesToNull"
      round
      destroy-on-close="true"
  >
    <van-card
        :tag="showUser.gender === 0 ? '男' : '女'"
        :title="`Ta的昵称: ${showUser.username} `"
        :thumb="showUser.avatarUrl"
        id="userCard"
    >
      <template #tags>
        <van-tag round type="primary" size="medium" v-for="tag in showUser.tags" style="margin-right: 8px; margin-top: 8px">
          {{tag}}
        </van-tag>
      </template>
    </van-card>
    <van-collapse v-model="activeNames" accordion v-if="showPopUpIndex">
      <van-collapse-item name="1">
        <template #title>
          <div><van-icon name="description-o" /> 个性签名：</div>
        </template>
        <van-highlight :keywords="showUser.profile" :source-string="showUser.profile" id="userPopShow"/>
        <van-highlight v-if="!showUser.profile" :keywords="'这个人很懒，还没有介绍自己'" :source-string="'这个人很懒，还没有介绍自己'" id="userPopShow"/>
      </van-collapse-item>
      <van-collapse-item name="2">
        <template #title>
          <div><van-icon name="phone-o" /> 联系方式：</div>
        </template>
        <van-highlight :keywords="showUser.phone" :source-string="showUser.phone" id="userPopShow"/>
        <van-highlight v-if="!showUser.phone" :keywords="'Ta未提供联系方式'" :source-string="'Ta未提供联系方式'" id="userPopShow"/>
      </van-collapse-item>
      <van-collapse-item name="3">
        <template #title>
          <div><van-icon name="envelop-o" /> 邮箱：</div>
        </template>
        <van-highlight :keywords="showUser.email" :source-string="showUser.email" id="userPopShow"/>
        <van-highlight v-if="!showUser.email" :keywords="'Ta未展示自己的邮箱'" :source-string="'Ta未展示自己的邮箱'" id="userPopShow"/>
      </van-collapse-item>
      <van-collapse-item name="4">
        <template #title>
          <div><van-icon name="contact-o" /> 星球编号：</div>
        </template>
        <van-highlight :keywords="showUser.planetCode" :source-string="showUser.planetCode ?? 'Ta还没有星球编号'" id="userPopShow"/>
        <van-highlight v-if="!showUser.planetCode" :keywords="'Ta还没有星球编号'" :source-string="'Ta还没有星球编号'" id="userPopShow"/>
      </van-collapse-item>
      <van-collapse-item name="5">
        <template #title>
          <div><van-icon name="flag-o" /> Ta 加入的队伍：</div>
        </template>
        <team-card-fro-view-members-list :team-list="userJoinTeamList" />
        <van-highlight v-if="userJoinTeamList.length < 1" :keywords="'Ta 还没有加入队伍'" :source-string="'Ta 还没有加入队伍'" id="userPopShow" />
      </van-collapse-item>
    </van-collapse>
  </van-popup>
</template>

<script setup lang="ts">

import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showFailToast, showSuccessToast, showToast} from "vant";
import {useRouter} from "vue-router";
import UserCardList from "../components/UserCardList.vue";
import TeamCardFroViewMembersList from "../components/TeamCardFroViewMembersList.vue";

// @ts-ignore
const router = useRouter();
const activeName = ref('public');
const teamList = ref([]);
const searchKeyText = ref('');
const showTab = ref(true);
const showTeamCard = ref(true);

// "查看成员"按钮-弹窗传值
const showPopUpUserTeamJoinFlag = ref();
const viewTeamId = ref();
const popUpFlag=(data:any) => {
  showPopUpUserTeamJoinFlag.value = data;
}
const popTeamId = (dataTwo:any) => {
  viewTeamId.value = dataTwo;
}
// 查看成员列表
const viewTeamUserList = ref([]);

// "了解我"按钮-弹窗传值
const showPopUpIndex = ref();
const showUser = ref();
const popUp=(indexDataOne: any)=>{
  showPopUpIndex.value = indexDataOne;
}
const popUser = (indexDataTwo: any) => {
  showUser.value = indexDataTwo;
  if(showUser.value.profile === null) {
    showUser.value.profile = '';
  }
  if(showUser.value.phone === null) {
    showUser.value.phone = '';
  }
  if(showUser.value.email === null) {
    showUser.value.email = '';
  }
}

// 用户加入的队伍列表
const userJoinTeamList = ref();
const activeNames = ref<string>();

/**
 * 标签页切换查询状态
 * @param name
 */
const onTabChange = (name: string) => {
  // 公开队伍
  if(name === 'public') {
    listTeam('', 0);
  } else {
    // 加密队伍
    listTeam('', 2);
  }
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
}

/**
 * 搜索用户加入的队伍
 * @returns {Promise<void>}
 */
const listUserTeam = async (userId: number) => {
  const res = await myAxios.get('/team/list/user/join', {
    params: {
      userId: userId,
      pageNum: 1,
    },
  });
  // @ts-ignore
  if (res?.code === 0 && res.data){
    userJoinTeamList.value = res.data;
  } else {
    showFailToast('我加入的队伍展示失败，请刷新重试');
  }
}

const activeNamesToNull = () => {
  activeNames.value = '';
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
#userPopShow {
  font-size: 15px;
  --van-highlight-tag-color: #1a1a1a;
}
</style>