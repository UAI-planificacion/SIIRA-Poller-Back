import { redis } from "../config/redis";

export interface SectionQuotaResponse {
	sectionId	: string;
	quota		: number;
}

export const getSectionQuota = async (
    sectionId: string
): Promise<SectionQuotaResponse | null> => {
	const rawQuota = await redis.get( `section:quota:${sectionId}` );

	if ( rawQuota === null ) {
		return null;
	}

	return {
		sectionId	: sectionId,
		quota		: Number( rawQuota )
	};
};
