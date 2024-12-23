<template>

  <van-cell center title="最佳推荐模式" id="match">
    <template #right-icon>
      <van-switch v-model="isMatchMode" />
    </template>
  </van-cell>
  <van-highlight :keywords="keywords" :source-string="text"
                 v-if="!isMatchMode"
                 id="keywordsMatchModeFontSize"/>
  <user-card-list :userList="userList" :userLoading="userLoading"/>
  <van-empty id="empty" v-if="!userList || userList.length < 1"
             image-size = 270px description="页面加载中 请稍候..."/>
</template>


<script setup lang="ts">

import { ref, watchEffect } from "vue";
import myAxios from "../plugins/myAxios.ts";
import {showSuccessToast, showToast} from "vant";
import {showFailToast} from "vant";
import UserCardList from "../components/UserCardList.vue";

// 匹配模式变量
const isMatchMode = ref<boolean>(false);

const userList = ref([]);
const userLoading = ref<boolean>(true);
const keywords = '默认推荐模式';
const text = '默认推荐模式';

/**
 * 加载数据
 */
const loadData = async () => {
  userLoading.value = true;
  let userListData;
  if(isMatchMode.value) {
    /**
     * 匹配推荐伙伴
     */
    showToast('正在匹配最佳伙伴！请稍候...')
    const num = 10;
    userListData = await myAxios.get('/user/match',{
      params: {
        num,
      },
    })
        .then(function (response) {
          console.log('/user/match succeed',response);
          showSuccessToast('匹配成功');
          return response?.data;
        })
        .catch(function (error) {
          console.log('/user/match error',error);
          showFailToast('匹配最佳伙伴失败');
        });
  } else {
    /**
     * 默认推荐
     */
    userListData = await myAxios.get('/user/recommend',{
      params: {
        pageSize: 8,
        pageNum: 1,
      },
    })
        .then(function (response) {
          console.log('/user/recommend succeed',response);
          return response?.data?.records;
        })
        .catch(function (error) {
          console.log('/user/recommend error',error);
          showFailToast('匹配伙伴失败');
        });
  }
  if (userListData){
    userListData.forEach(user => {
      if (user.tags){
        user.tags = JSON.parse(user.tags);
      }
    })
    userList.value = userListData;
  }
  userLoading.value = false;
}

// 监听isMatchMode变化 => 调整匹配模式
watchEffect(() => {
  loadData();
})

// const mockUser = [
//   {
//   id: 10,
//   username: '陈凡',
//   userAccount: 'Hang Yunjie',
//   avatarUrl: 'src/assets/vue.svg',
//   gender: '男',
//   profile: '一名原神玩家，喜欢Java开发和玩绝区零！谢谢大家，可以与我合作！',
//   phone: '13265457908',
//   email: '1256661151@qq.com',
//   userRole: 0,
//   planetCode: '2',
//   tags: ['java', 'emo中', '打工人', '原神', '绝区零', '王者荣耀'],
//   createTime: new Date(),
//   },
//   {
//     id: 1,
//     username: '树脂鼠鼠果酱',
//     userAccount: 'Guo Jianghui',
//     avatarUrl: 'src/assets/cuteXiaBa.jpg',
//     gender: '男',
//     profile: '喜欢Java开发、王者荣耀！谢谢大家！',
//     phone: '15083857269',
//     email: '1258981151@qq.com',
//     userRole: 0,
//     planetCode: '1',
//     tags: ['java', 'emo中', '打工人', '王者荣耀'],
//     createTime: new Date(),
//   },
// ]

</script>
<style scoped>
#empty {
  --van-empty-description-font-size: 21px;
  --van-empty-description-padding: 10px;
}
#match {
  font-size: 15px;
  font-weight: 760;
  opacity: 94%;
}
#keywordsMatchModeFontSize {
  font-size: 17px;
  text-align: center;
  margin-top: 8px;
}
</style>