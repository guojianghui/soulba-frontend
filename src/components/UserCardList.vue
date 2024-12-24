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
      <van-button plain
                  size="small"
                  @click="toDetailedUserPage"
                  type="primary"
                  id="contactMeButton"
      >
        <van-icon name="fire-o" color="#EE0A24" id="contactMeIcon"/>
        了解我
      </van-button>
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

/**
 * 去详细用户页
 */
const toDetailedUserPage = () => {
  // todo
}

</script>

<style scoped>
#userCard {
  --van-card-thumb-radius: 50%;
}
#contactMeButton {
  font-size: 15px;
  opacity: 78%;
  --van-button-border-width: 1.5px;
}
</style>