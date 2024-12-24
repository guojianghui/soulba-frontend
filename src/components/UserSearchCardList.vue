<template>
  <div>
    <van-card
        v-for="user in props.userSearchList"
        :tag="user.gender === 0 ? '男' : '女'"
        :desc="user.profile"
        :title="`${user.username} (星球编号:${user.planetCode})`"
        :thumb="user.avatarUrl"
        id="userSearchCard"
    >
      <template #tags>
        <van-tag round type="primary" size="medium" v-for="tag in user.tags" style="margin-right: 8px; margin-top: 8px">
          {{tag}}
        </van-tag>
      </template>
      <template #footer>
        <van-button type="primary" size="small">联系我</van-button>
        <van-button plain
                    size="small"
                    icon="https://fastly.jsdelivr.net/npm/@vant/assets/user-active.png"
                    @click="toAddTeamPage"
                    type="primary"
                    id="createTeam"
        >创建队伍</van-button>
      </template>
    </van-card>
  </div>
</template>

<script setup lang="ts">

import { UserType } from "../models/user";

interface UserSearchCardListProps {
  userSearchList: UserType[];
}

const props = withDefaults(defineProps<UserSearchCardListProps>(), {
  // @ts-ignore
  userSearchList: [] as UserType[],
})

</script>

<style scoped>
#userSearchCard {
  --van-card-thumb-radius: 50%;
}
</style>