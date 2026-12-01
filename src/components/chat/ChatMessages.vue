<script setup lang="ts">
import type { ChatMessage } from '../../interfaces/chat-message.interface.ts';
import { ref, watch } from 'vue';
import ChatBubble from './ChatBubble.vue';
const chatRef = ref<HTMLDivElement | null>(null)

interface Props {
    messages: ChatMessage[]
}
const props = defineProps<Props>();

watch(
    () => props.messages.length,
    () => {
        chatRef.value?.scrollTo({
            behavior: 'smooth',
            top: chatRef.value.scrollHeight
        })
    },
    { flush: 'post' },
)
</script>


<template>
    <div ref="chatRef" class="chat-messages">
        <div class="chat-messages__list">
            <ChatBubble
                v-for="message in messages"
                :key="message.id"
                v-bind="message"
            />
        </div>
    </div>
</template>

<style scoped>
.chat-messages {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 1rem;
    color: var(--text);
}

.chat-messages__list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}
</style>
