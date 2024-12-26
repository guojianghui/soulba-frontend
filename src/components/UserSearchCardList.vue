<template>
  <div>
    <van-card
        v-for="user in props.userSearchList"
        :tag="user.gender === 0 ? '男' : '女'"
        :title="`${user.username} (星球编号:${user.planetCode})`"
        :thumb="user.avatarUrl"
        id="userSearchCard"
    >
      <template #tags>
        <van-tag round type="primary" size="medium" v-for="tag in user.tags" style="margin-right: 8px;margin-top: 7px;margin-bottom: 7px">
          {{tag}}
        </van-tag>
      </template>
      <template #footer>
        <van-button plain
                    size="small"
                    @click="popUpDetailedUserInfo(user)"
                    type="primary"
                    id="contactMeButton"
        >
          <van-icon name="fire-o" color="#EE0A24" id="contactMeIcon"/>
          了解我
        </van-button>
      </template>
    </van-card>
  </div>
</template>

<script setup lang="ts">

import { UserType } from "../models/user";
import {ref} from "vue";

interface UserSearchCardListProps {
  userSearchList: UserType[];
}

const showPopUp = ref(false);
const emit = defineEmits(['popUp','popUser'])
const props = withDefaults(defineProps<UserSearchCardListProps>(), {
  // @ts-ignore
  userSearchList: [] as UserType[],
})

/**
 * 弹出详细伙伴信息
 */
const popUpDetailedUserInfo = (user) => {
  showPopUp.value = true;
  emit('popUp', showPopUp.value)
  emit('popUser', user)
  showPopUp.value = false;
}
</script>

<style scoped>
#userSearchCard {
  --van-card-thumb-radius: 50%;
}
#contactMeButton {
  font-size: 15px;
  opacity: 78%;
  --van-button-border-width: 1.5px;
  margin-top: 8px;
}
</style>