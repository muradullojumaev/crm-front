<script setup>
defineProps({
    labelName: {
        type: String,
        required: true
    },
    propsId: {
        required: true
    },
    inputType: {
        default: "text"
    },
    modelValue: {
        default: ""
    }
})

defineEmits(['update:modelValue'])
</script>

<template>
    <div class="mb-3">
        <label :for="propsId" class="form-label">{{ labelName }}</label>
        <input
            :id="propsId"
            :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"
            :type="inputType"
            class="form-control"
        >
    </div>
</template>