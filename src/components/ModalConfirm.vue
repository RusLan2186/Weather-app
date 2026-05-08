<template>
  <Teleport to="body">
    <div class="modal-overlay" @click.self="emit('cancel')">
      <div class="modal">
        <div class="modal__title">{{ title }}</div>
        <div class="modal__message">{{ message }}</div>
        <div class="modal__actions">
          <button
            v-if="cancelText"
            class="modal__btn modal__btn--cancel"
            @click="emit('cancel')"
          >
            {{ cancelText }}
          </button>
          <button
            class="modal__btn modal__btn--confirm"
            @click="emit('confirm')"
          >
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: "Підтвердження",
  },
  message: {
    type: String,
    default: "Ви впевнені?",
  },
  cancelText: {
    type: String,
    default: "Скасувати",
  },
  confirmText: {
    type: String,
    default: "Підтвердити",
  },
});

const emit = defineEmits(["confirm", "cancel"]);
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 28px;
  width: 100%;
  max-width: 380px;
  margin: 0 20px;
  animation: slideUp 0.2s ease;
}

.modal__title {
  font-size: 18px;
  font-weight: 600;
  color: #222;
  margin-bottom: 10px;
}

.modal__message {
  font-size: 15px;
  color: #555;
  line-height: 1.5;
  margin-bottom: 24px;
}

.modal__actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.modal__btn {
  padding: 9px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}

.modal__btn--cancel {
  background: #f0f2f5;
  color: #333;
}

.modal__btn--cancel:hover {
  background: #e2e5ea;
}

.modal__btn--confirm {
  background: #e74c3c;
  color: white;
}

.modal__btn--confirm:hover {
  background: #c0392b;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
