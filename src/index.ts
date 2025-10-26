import { TRoles, TSDKConfig } from "./types"
import { evaluateFlag } from './handlers/evaluate-flag';

class Flagout {
    private config: TSDKConfig;

    constructor(config: TSDKConfig) {
        if (!config.apiKey) {
            throw new Error("API Key is required")
        }
        this.config = config;
    }

    public evaluate = async (slug: string, userRole: TRoles = 'ALL', userId?: string) => evaluateFlag(this.config.apiKey, slug, userRole, userId)
}

export default Flagout;