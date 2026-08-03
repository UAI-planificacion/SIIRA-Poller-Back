import { FastifyInstance, FastifyPluginAsync } from "fastify";
import { redis } from "../config/redis";

export const healthRoutes: FastifyPluginAsync = async (
    fastify: FastifyInstance
): Promise<void> => {
	fastify.get( "/health", async ( _, reply ) => {
		try {
			await redis.ping();
			return reply.status( 200 ).send( { status: "ok" } );
		} catch ( error ) {
			return reply.status( 500 ).send( {
				status	: "error",
				message	: "Redis connection failed"
			} );
		}
	});
};
