import {
    FastifyInstance,
    FastifyPluginAsync,
    FastifyRequest,
    FastifyReply
} from "fastify";

import { getSectionQuota } from "../services/quotaService";


export interface QuotaParams {
	sectionId	: string;
}


export const quotaRoutes: FastifyPluginAsync = async (
    fastify: FastifyInstance
): Promise<void> => {
	fastify.get( "/api/v1/sections/:sectionId/quota", async (
		request	: FastifyRequest<{ Params: QuotaParams }>,
		reply	: FastifyReply
	): Promise<void> => {
		const { sectionId } = request.params;

		try {
			const quotaData = await getSectionQuota( sectionId );

			if ( quotaData === null ) {
				return reply.status( 404 ).send( {
					statusCode	: 404,
					error		: "Not Found",
					message		: `Quota not found for section: ${sectionId}`
				});
			}

			return reply.status( 200 ).send( quotaData );
		} catch ( error ) {
			return reply.status( 500 ).send( {
				statusCode	: 500,
				error		: "Internal Server Error",
				message		: "Failed to retrieve quota"
			});
		}
	});
};
