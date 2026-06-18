<template>
  <SfInput v-bind="$attrs" :invalid="invalid">
    <template v-if="status !== 'none'" #suffix>
      <SfIconCheck v-if="status === 'valid'" data-testid="field-status-valid" size="sm" class="text-positive-700" />
      <SfIconClose v-else data-testid="field-status-invalid" size="sm" class="text-negative-700" />
    </template>
  </SfInput>
</template>

<script setup lang="ts">
import { SfInput, SfIconCheck, SfIconClose } from '@storefront-ui/vue';
import type { FormStatusInputProps } from '~/components/ui/Form/types';

// Forward all bindings (v-model, name, vee-validate field attributes, ...) to the inner SfInput.
defineOptions({ inheritAttrs: false });

withDefaults(defineProps<FormStatusInputProps>(), { status: 'none', invalid: false });
</script>
