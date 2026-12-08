import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_DASHBOARD_API_URL || 'mock://dashboard' })
if (api.defaults.baseURL.startsWith('mock://')) {
  api.defaults.adapter = async config => ({
    data: {
      stats: [
        { label: 'طلبات اليوم', value: 24 },
        { label: 'اشتراكات نشطة', value: 128 },
        { label: 'لم يتم الاستلام', value: 5 },
        { label: 'شكاوى مفتوحة', value: 5 },
      ],
      weeklyOrders: [3, 8, 11, 4, 7, 9, 6],
      weekdays: ['الجمعة', 'الخميس', 'الأربعاء', 'الثلاثاء', 'الاثنين', 'الأحد', 'السبت'],
      actions: [],
    },
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  })
}

export const getDashboardSummary = async () => (await api.get('/summary')).data
