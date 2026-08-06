import {
    FastifyInstance,
    FastifyPluginAsync,
    FastifyRequest,
    FastifyReply
} from "fastify";

import { getSessionQuota } from "../services/quotaService";


export interface QuotaParams {
	sessionId	: string;
}


export const quotaRoutes: FastifyPluginAsync = async (
    fastify: FastifyInstance
): Promise<void> => {
	fastify.get( "/api/v1/sessions/:sessionId/quota", async (
		request	: FastifyRequest<{ Params: QuotaParams }>,
		reply	: FastifyReply
	): Promise<void> => {
		const { sessionId } = request.params;

		try {
			const quotaData = await getSessionQuota( sessionId );

			if ( quotaData === null ) {
				return reply.status( 404 ).send( {
					statusCode	: 404,
					error		: "Not Found",
					message		: `Quota not found for session: ${sessionId}`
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
