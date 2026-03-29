<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { railApi } from './services/api'
import type { OppoGrSettingRequest, OppoGrSettingResponse, FieldConfig } from './types'

const primaryCategory = ref('')
const subType = ref('')
const isLoading = ref(false)
const result = ref<OppoGrSettingResponse | null>(null)
const error = ref('')

const primaryOptions = [
  { value: 'rail', label: 'Rails (导轨)' },
  { value: 'motor', label: 'Motors (马达)' },
]

const railControllers = [
  { value: 'OppoGrSetting', label: 'OppoGrSetting (对重导轨)' },
  { value: 'RailSetting', label: 'RailSetting (导轨设置)' },
  { value: 'StandardCarGuideRail', label: 'StandardCarGuideRail (标准轿厢导轨)' },
  { value: 'StandardCwtGr', label: 'StandardCwtGr (对重导轨标准)' },
  { value: 'StiffnerSetting', label: 'StiffnerSetting (加强筋设置)' },
  { value: 'Tk5aFillerSetting', label: 'Tk5aFillerSetting (TK5A填充设置)' },
  { value: 'TopMacGrKmSetting', label: 'TopMacGrKmSetting (轿顶导轨公里设置)' },
  { value: 'TopOppGrKmSetting', label: 'TopOppGrKmSetting (对重导轨公里设置)' },
  { value: 'XSetting', label: 'XSetting (X设置)' },
]

const motorControllers = [
  { value: 'MotorSelection', label: 'MotorSelection (马达选型)' },
]

const subTypeOptions = computed(() => {
  if (primaryCategory.value === 'rail') {
    return railControllers
  } else if (primaryCategory.value === 'motor') {
    return motorControllers
  }
  return []
})

const formFields = computed<FieldConfig[]>(() => {
  if (subType.value === 'OppoGrSetting') {
    return [
      { key: 'typProductModel', label: 'Product Model', type: 'text' as const, required: true },
      { key: 'typCarGr', label: 'Car Guide', type: 'text' as const, required: true },
      { key: 'typMacHoisting', label: 'Mac Hoisting', type: 'text' as const, required: false },
      { key: 'typCarSling', label: 'Car Sling', type: 'text' as const, required: false },
      { key: 'typElecFeatLwd', label: 'Electrical Feature', type: 'text' as const, required: false },
      { key: 'dimTravelHeightH', label: 'Travel Height', type: 'number' as const, unit: 'mm', required: false },
      { key: 'valRatedSpeed', label: 'Rated Speed', type: 'number' as const, unit: 'm/s', required: false },
    ]
  }
  return []
})

const formData = ref<Record<string, string>>({})

watch(subType, () => {
  formData.value = {}
  result.value = null
  error.value = ''
})

watch(primaryCategory, () => {
  subType.value = ''
  result.value = null
  error.value = ''
})

const hasQueryFields = computed(() => {
  return formFields.value.some(field => formData.value[field.key])
})

const submitQuery = async () => {
  if (!subType.value) {
    error.value = 'Please select a sub-type'
    return
  }

  if (!hasQueryFields.value) {
    error.value = '请输入至少一个检索条件'
    return
  }

  isLoading.value = true
  error.value = ''
  result.value = null

  try {
    const request: OppoGrSettingRequest = {}
    for (const field of formFields.value) {
      const value = formData.value[field.key]
      if (value) {
        if (field.type === 'number') {
          (request as any)[field.key] = parseFloat(value)
        } else {
          (request as any)[field.key] = value
        }
      }
    }

    const response = await railApi.queryOppoGrSetting(request)
    result.value = response
  } catch (e: any) {
    error.value = e.response?.data?.message || e.message || 'Query failed'
  } finally {
    isLoading.value = false
  }
}

const resetForm = () => {
  formData.value = {}
  result.value = null
  error.value = ''
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background">
    <header class="flex justify-between items-center w-full px-6 py-3 max-w-full mx-auto bg-white border-b border-slate-200 sticky top-0 z-30">
      <div class="flex items-center gap-8">
        <span class="text-xl font-bold text-[#005db6] tracking-tighter">TechQuery</span>
      </div>
      <div class="flex items-center gap-2 md:gap-4">
        <button class="flex items-center gap-1.5 p-2 text-slate-500 hover:text-[#005db6] hover:bg-slate-50 rounded-lg transition-colors">
          <span class="material-symbols-outlined">help</span>
          <span class="hidden md:inline text-sm font-semibold font-['Manrope']">Help</span>
        </button>
        <button class="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
          <span class="material-symbols-outlined">notifications</span>
        </button>
        <button class="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
          <span class="material-symbols-outlined">settings</span>
        </button>
        <div class="h-6 w-px bg-slate-200 mx-1"></div>
        <img alt="User Profile" class="w-8 h-8 rounded-full border border-slate-200 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRxnrm2M1hNYM4saQAhKIprJ8x_AOWlnfF-FXOIdqoiRxHDW5qyAHjjDlfeZD2FalLJMRepDqtbKGMX0mnEUSAso4gAi1kGHlzDTbdvvHiFL9QGQ553mb7ES-ak5psfMTNJw0a8N3hulyqukMyFqUEG1IsqGAIndd0hAVk3NyVuSM5rsIkitlj4IfGQilCjmlEee1OBA1DoeLm_pdEL7BM--qv6jOUOqvsPehq2g7N5usZFEBkgezecUfNSppH8WEzFsPKa6lqYX0"/>
      </div>
    </header>

    <main class="flex-1 flex flex-col">
      <section class="p-6 md:p-10 flex-1 bg-surface">
        <div class="max-w-4xl mx-auto space-y-8">
          <div class="flex flex-col gap-1 text-center md:text-left">
            <h2 class="text-display-md text-3xl font-extrabold text-on-surface tracking-tight">Component Query System</h2>
            <p class="text-body-md text-on-surface-variant">Configure technical parameters to find specific industrial hardware models from our stable inventory.</p>
          </div>

          <div class="bg-surface-container-lowest p-6 md:p-8 rounded-xl shadow-sm border border-outline-variant/15">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div class="space-y-2">
                <label class="block text-[0.6875rem] font-semibold text-on-surface-variant uppercase tracking-wider">Primary Category</label>
                <div class="relative">
                  <select v-model="primaryCategory" class="w-full appearance-none bg-surface-container-highest border-none rounded-md px-4 py-3 text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:bg-white transition-all cursor-pointer">
                    <option value="" disabled>Select category</option>
                    <option v-for="opt in primaryOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
                  </select>
                  <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">keyboard_arrow_down</span>
                </div>
              </div>
              <div class="space-y-2">
                <label class="block text-[0.6875rem] font-semibold text-on-surface-variant uppercase tracking-wider">Sub-Type Specification</label>
                <div class="relative">
                  <select v-model="subType" :disabled="!primaryCategory" class="w-full appearance-none bg-surface-container-highest border-none rounded-md px-4 py-3 text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:bg-white transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    <option value="" disabled>{{ primaryCategory ? 'Select sub-type' : 'Select category first' }}</option>
                    <option v-for="opt in subTypeOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
                  </select>
                  <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">keyboard_arrow_down</span>
                </div>
              </div>
            </div>

            <div v-if="subType === 'OppoGrSetting'" class="flex flex-col md:flex-row gap-8 items-start">
              <div class="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8">
                <div v-for="field in formFields" :key="field.key" class="space-y-1.5">
                  <label class="block text-[0.6875rem] font-semibold text-on-surface-variant">
                    {{ field.label }}
                    <span v-if="field.unit" class="text-primary ml-1">({{ field.unit }})</span>
                  </label>
                  <input
                    v-if="field.type === 'text' || field.type === 'number'"
                    v-model="formData[field.key]"
                    :type="field.type"
                    class="w-full bg-surface-container-highest border-none rounded-md px-4 py-2.5 text-body-md focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                    :placeholder="`Enter ${field.label.toLowerCase()}`"
                  />
                  <select
                    v-else-if="field.type === 'select'"
                    v-model="formData[field.key]"
                    class="w-full bg-surface-container-highest border-none rounded-md px-4 py-2.5 text-body-md focus:ring-2 focus:ring-primary focus:bg-white transition-all appearance-none"
                  >
                    <option value="">Select</option>
                  </select>
                </div>
              </div>
              <div class="w-full md:w-auto md:pt-[1.4rem] flex flex-col gap-3">
                <button 
                  @click="submitQuery" 
                  :disabled="isLoading"
                  class="w-full md:w-auto bg-gradient-to-br from-primary to-primary-dim text-on-primary px-8 py-3 rounded-md font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span class="material-symbols-outlined">search</span>
                  {{ isLoading ? 'Searching...' : 'Search' }}
                </button>
                <button 
                  @click="resetForm" 
                  :disabled="isLoading"
                  class="w-full md:w-auto bg-white border border-slate-300 text-on-surface px-8 py-2.5 rounded-md font-bold flex items-center justify-center gap-2 hover:bg-slate-50 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span class="material-symbols-outlined">refresh</span>
                  Reset
                </button>
              </div>
            </div>
            <div v-else-if="subType && subType !== 'OppoGrSetting'" class="text-center py-8 text-on-surface-variant">
              <p>Sub-type "{{ subType }}" query form coming soon...</p>
            </div>
          </div>

          <div v-if="error" class="w-full bg-red-50 p-6 rounded-xl border border-red-200">
            <p class="text-red-600 font-semibold">Error: {{ error }}</p>
          </div>

          <div v-if="result" class="w-full bg-white p-8 rounded-xl border border-outline-variant/15 flex flex-col justify-center min-h-[200px]">
            <div class="flex items-start gap-4">
              <div class="bg-primary-container p-3 rounded-lg text-primary">
                <span class="material-symbols-outlined text-3xl">inventory_2</span>
              </div>
              <div>
                <h3 class="text-[0.6875rem] font-bold text-on-surface-variant uppercase tracking-[0.1em] mb-1">Query Result</h3>
                <p class="text-2xl font-bold text-on-surface">
                  查询结果：符合条件的型号为 <span class="text-primary">{{ result.result || 'N/A' }}</span>
                </p>
                <div class="mt-4 flex flex-wrap gap-2">
                  <span class="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-[0.6875rem] font-semibold">
                    Matched: {{ result.matchedRule || 'N/A' }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer class="mt-auto border-t border-slate-200 bg-white p-4">
        <div class="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center text-[0.6875rem] font-medium text-on-surface-variant gap-4">
          <div class="flex items-center gap-6">
            <span>TechQuery © 2024 Industrial Systems Division</span>
            <a class="hover:text-primary" href="#">Global Specifications</a>
            <a class="hover:text-primary" href="#">Support Portal</a>
          </div>
          <div class="flex items-center gap-4 bg-surface-container-highest px-3 py-1.5 rounded-full">
            <span class="material-symbols-outlined text-sm">cloud_done</span>
            <span>Ready to query</span>
          </div>
        </div>
      </footer>
    </main>
  </div>
</template>

<style scoped>
</style>
