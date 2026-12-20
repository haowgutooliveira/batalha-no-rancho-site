<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: { type: String, required: true },
  modelValue: { type: Boolean, default: false },
  name: { type: String, default: '' },
  erro: { type: String, default: '' },
  obrigatorio: { type: Boolean, default: false },
})
defineEmits(['update:modelValue'])
const idErro = computed(() => `${props.id}-erro`)
</script>

<template>
  <div class="caixa">
    <label :for="id" class="caixa__rotulo">
      <input
        :id="id"
        :name="name || id"
        type="checkbox"
        :checked="modelValue"
        :aria-required="obrigatorio ? 'true' : undefined"
        :aria-invalid="erro ? 'true' : undefined"
        :aria-describedby="erro ? idErro : undefined"
        @change="$emit('update:modelValue', $event.target.checked)"
      />
      <span><slot /><span v-if="obrigatorio" class="obrigatorio" aria-hidden="true"> *</span></span>
    </label>
    <p v-if="erro" :id="idErro" class="campo__erro" :data-erro="name || id">{{ erro }}</p>
  </div>
</template>
