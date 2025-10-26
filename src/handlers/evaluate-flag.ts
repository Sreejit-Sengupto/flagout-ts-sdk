import axios from "axios"
import { TRoles } from "../types"
import { TEvaluateFlagResponse } from "../types/response"
import { API_ENDPOINT } from "../constants"

export const evaluateFlag = async (apiKey: string, slug: string, userRole: TRoles, userId?: string) => {
    try {
        const response = await axios.request<TEvaluateFlagResponse>({
            url: `${API_ENDPOINT}/api/v1/flags/evaluate`,
            method: 'GET',
            headers: {
                'X-flagout-key': apiKey
            },
            params: {
                slug,
                user_id: userId,
                user_role: userRole
            },
        })
        if (response.status !== 200) {
            throw new Error("Failed to evaluate flag")
        }
        return { message: response.data.message, showFeature: response.data.data.showFeature }
    } catch (error: any) {
        throw new Error(error.response.data.data[0])
    }
}