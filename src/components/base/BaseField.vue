<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  modelValue: { type: String, default: '' },
  type: { type: String, default: 'text' },
  name: { type: String, default: '' },
  autocomplete: { type: String, default: undefined },
  inputmode: { type: String, default: undefined },
  placeholder: { type: String, default: undefined },
  maxlength: { type: [String, Number], default: undefined },
  erro: { type: String, default: '' },
  obrigatorio: { type: Boolean, default: false },
  // máscara/filtro opcional: recebe o texto digitado e devolve o texto que fica no campo
  formatar: { type: Function, default: null },
})
const emit = defineEmits(['update:modelValue', 'blur'])
function aoDigitar(e) {
  const v = props.formatar ? props.formatar(e.target.value) : e.target.value
  if (v !== e.target.value) e.target.value = v
  emit('update:modelValue', v)
}
const idErro = computed(() => `${props.id}-erro`)
</script>

<template>
  <div class="campo">
    <label :for="id">{{ label }}<span v-if="obrigatorio" class="obrigatorio" aria-hidden="true"> *</span></label>
    <input
      :id="id"
      :name="name || id"
      :type="type"
      :value="modelValue"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :aria-required="obrigatorio ? 'true' : undefined"
      :aria-invalid="erro ? 'true' : undefined"
      :aria-describedby="erro ? idErro : undefined"
      @input="aoDigitar"
      @blur="$emit('blur', $event)"
    />
    <p v-if="erro" :id="idErro" class="campo__erro" :data-erro="name || id">{{ erro }}</p>
  </div>
</template>
