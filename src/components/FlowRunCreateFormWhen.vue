<template>
  <p-content class="flow-run-create-form-when">
    <p-button-group v-model="when" :options="['Now', 'Later']" small />

    <template v-if="when == 'Later'">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <p-label label="Date" :message="dateErrorMessage" :state="dateState">
          <DateInput v-model="dateInput" />
        </p-label>
        <p-label
          label="Time"
          :description="`Time zone: ${timezone}`"
          :message="timeErrorMessage"
          :state="timeState"
        >
          <p-native-time-input v-model="adjustedTime" />
        </p-label>
      </div>
    </template>
  </p-content>
</template>

<script lang="ts" setup>
  import { useValidation } from '@prefecthq/vue-compositions'
  import { computed, ref } from 'vue'
  import DateInput from '@/components/DateInput.vue'
  import { combineDateAndTime } from '@/utilities/scheduledTime'
  import { assignTimezone, selectedTimezone, unassignTimezone } from '@/utilities/timezone'
  import { isRequiredIf } from '@/utilities/validation'

  const props = defineProps<{
    start: Date | null,
  }>()

  const emit = defineEmits<{
    'update:start': [Date | null],
  }>()

  const when = ref<'Now' | 'Later'>('Now')
  const startDate = ref<Date | null>(props.start)
  const startTime = ref<Date | null>(props.start)
  const { state: dateState, error: dateErrorMessage } = useValidation(startDate, isRequiredIf(() => when.value === 'Later')('Start date'))
  const { state: timeState, error: timeErrorMessage } = useValidation(startTime, isRequiredIf(() => when.value === 'Later')('Start time'))

  const dateInput = computed({
    get: () => startDate.value,
    set(value) {
      startDate.value = value
      updateStart()
    },
  })

  const adjustedTime = computed({
    get: () => startTime.value ? assignTimezone(startTime.value) : null,
    set(value) {
      startTime.value = value ? unassignTimezone(value) : null
      updateStart()
    },
  })

  const timezone = computed(() => selectedTimezone.value ?? Intl.DateTimeFormat().resolvedOptions().timeZone)

  function updateStart(): void {
    const value = startDate.value && startTime.value
      ? combineDateAndTime(startDate.value, startTime.value)
      : null

    emit('update:start', value)
  }
</script>
