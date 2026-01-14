import { ISuccessReponse } from "../../../core/types/success-response.type"


export const SuccessResponse = (params: ISuccessReponse) => {
    return {
        success: true,
        data: params.data && params.data
    }
}