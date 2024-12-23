<template>

  <van-skeleton title avatar :row="3"
                :loading="props.userLoading"
                v-for="user in props.userList">
  <van-card
      :tag="user.gender === 0 ? '男' : '女'"
      :desc="user.profile"
      :title="`${user.username} (星球编号:${user.planetCode})`"
      :thumb="user.avatarUrl"
      id="userCard"
  >
    <template #tags>
      <van-tag round type="primary" size="medium" v-for="tag in user.tags" style="margin-right: 8px; margin-top: 8px">
        {{tag}}
      </van-tag>
    </template>
    <template #footer>
      <van-button type="primary" size="small">联系我</van-button>
    </template>
  </van-card>
  </van-skeleton>

</template>

<script setup lang="ts">

import { UserType } from "../models/user";

interface UserCardListProps {
  userLoading: boolean;
  userList: UserType[];
}

const props = withDefaults(defineProps<UserCardListProps>(), {
  userLoading: true,
  // @ts-ignore
  userList: [] as UserType[],
})

</script>

<style scoped>
#userCard {
  --van-card-thumb-radius: 50%;
}
</style>