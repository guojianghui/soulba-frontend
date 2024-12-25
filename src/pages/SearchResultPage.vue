<template>
  <UserSearchCardList :user-search-list="userSearchList" />
  <van-empty id="empty" v-if="flag" description="正在搜索中 请稍候..."/>
  <van-empty id="empty" v-if="(!flag) && (!userSearchList || userSearchList.length < 1)" description="抱歉！搜索结果为空"/>
</template>

<script setup lang="ts">

import {useRoute} from "vue-router";
import {onMounted, ref} from "vue";
import myAxios from "../plugins/myAxios.ts";
import qs from 'qs';
import {showFailToast} from "vant";
import UserSearchCardList from "../components/UserSearchCardList.vue";

const route = useRoute();
const { tags,searchText } = route.query;
const userSearchList = ref([]);
const flag = ref(true);

onMounted( async () =>{
  const userListData = await myAxios.get('/user/search',{
    params: {
      tagNameList: tags,
      searchText: searchText
    },
    paramsSerializer: {
      serialize: params => qs.stringify(params, { indices: false}),
    }
  })
      .then(function (response) {
        console.log('/user/search/tags succeed',response);
        flag.value = false;
        return response?.data;
      })
      .catch(function (error) {
        console.log('/user/search/tags error',error);
        showFailToast('请求失败');
      });
  if (userListData){
    userListData.forEach(user =>{
      if (user.tags){
        user.tags = JSON.parse(user.tags);
      }
    })
    userSearchList.value = userListData;
  }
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
</style>