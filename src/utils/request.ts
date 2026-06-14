import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'

// 环境配置
const ENV_CONFIG = {
    development: '/api/travel', // 使用 Vite 代理
    production: import.meta.env.VITE_API_BASE_URL,
}

const currentEnv = import.meta.env.MODE as keyof typeof ENV_CONFIG
const baseurl = ENV_CONFIG[currentEnv] || ENV_CONFIG.development

// 调试信息
console.log('=== 环境配置 ===')
console.log('Mode:', currentEnv)
console.log('BaseURL:', baseurl)
console.log('VITE_API_BASE_URL:', import.meta.env.VITE_API_BASE_URL)
console.log('================')

const request = axios.create({
    baseURL: baseurl,
    timeout: 300000,
    headers: {
        'Content-Type': 'application/json'
    }
})

request.interceptors.request.use(
    config => {
        return config
    },

    error => {
        return Promise.reject(error)
    }
)

request.interceptors.response.use(
    response => {
        return response
    },
    error => {
        return Promise.reject(error)
    }
)

export function post<T extends object>(url: string, data: T, config?: AxiosRequestConfig) {
    return request.post(url, data, config)
}

export function get<P = any, R = any>(url: string, params?: P): Promise<AxiosResponse<R>> {
    return request.get(url, { params });
}

/** 处理流式接口 */
export async function fetchStream(url: string, data: any, onChunk: (chunk: any) => void, onComplete: () => void, onError: (error: any) => void) {
    /** 请求控制器 */
    const controller = new AbortController();

    try {
        const response = await fetch(`/api/travel/${url}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data),
            signal: controller.signal
        })
        // const response = await post('/chat', data, {
        //     responseType: 'stream',  // 关键配置
        //     signal: controller.signal
        // });

        /** 获取响应体 */
        const reader = response.body?.getReader() // fetch
        // const reader = response.data?.getReader() // axios
        /** 将二进制数据解码为字符串 */
        const decoder = new TextDecoder()

        while (true) {
            if (!reader) break;
            const { done, value } = await reader?.read()
            if (done) break;

            const chunk = decoder.decode(value, { stream: true })
            const lines = chunk.split('\n').filter(line => line.trim())

            for (const line of lines) {
                try {
                    /** 判断开头是否为流式输出的格式 */
                    if (line.startsWith('data: ')) {
                        const jsonStr = line.substring(6)
                        const jsonData = JSON.parse(jsonStr)
                        if (jsonData.type === 'chunk') {
                            onChunk(jsonData.content)
                        } else if (jsonData.done) {
                            onComplete()
                        } else if (jsonData.error) {
                            onError(jsonData.error)
                        }
                    }
                } catch (error) {
                    onError('流式数据解析异常')
                }
            }
        }

        return controller.abort(); //所有请求完成后，终止流式读取
    } catch (error) {
        onError(error)
    }
}

