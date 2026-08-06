import { redis } from "../config/redis";

export interface SessionQuotaResponse {
	sessionId	: string;
	quota		: number;
}

export const getSessionQuota = async (
	sessionId: string
): Promise<SessionQuotaResponse | null> => {
	const rawQuota = await redis.get( `session:quota:${sessionId}` );

	if ( rawQuota === null ) {
		return null;
	}

	return {
		sessionId	: sessionId,
		quota		: Number( rawQuota )
	};
};

